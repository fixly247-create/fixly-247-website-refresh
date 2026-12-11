import { buildFormspreePayload, FORMSPREE_ENDPOINT, validateEnquiry, type Enquiry } from "./enquiry";

type Env = { RESEND_API_KEY?: string };
type WorkerContext = { waitUntil?: (promise: Promise<unknown>) => void };
type JsonRecord = Record<string, unknown>;

const MAX_BODY_SIZE = 12_000;
const MAX_MESSAGE_LENGTH = 5_000;

function response(status: number, data: Record<string, unknown>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function isRecord(value: unknown): value is JsonRecord {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function parseEnquiry(body: JsonRecord): Enquiry | null {
  const required = ["fullName", "email", "phone", "company", "message"] as const;
  for (const key of required) if (typeof body[key] !== "string") return null;
  if (!Array.isArray(body.services) || !body.services.every((x: unknown) => typeof x === "string")) return null;
  const inquiry: Enquiry = {
    fullName: (body.fullName as string).trim(),
    email: (body.email as string).trim(),
    phone: (body.phone as string).trim(),
    company: (body.company as string).trim(),
    services: (body.services as string[]).map((s) => s.trim()),
    message: (body.message as string).trim(),
  };
  if (inquiry.fullName.length > 100 || inquiry.email.length > 254 ||
      inquiry.phone.length > 80 || inquiry.company.length > 150 ||
      inquiry.message.length > MAX_MESSAGE_LENGTH ||
      inquiry.services.length > 15 || inquiry.services.some((s) => s.length > 100)) return null;
  if (Object.keys(validateEnquiry(inquiry)).length > 0) return null;
  return inquiry;
}

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (match) => {
    if (match === "&") return "&amp;";
    if (match === "<") return "&lt;";
    if (match === ">") return "&gt;";
    if (match === '"') return "&quot;";
    return "&#39;";
  });
}

async function sendConfirmation(
  name: string,
  email: string,
  apiKey: string,
  httpFetch: typeof fetch,
): Promise<"queued" | "provider_error"> {
  const greeting = "Hi " + name + ",";
  const text = [
    greeting, "",
    "Thank you for reaching out to Fixly 247!", "",
    "We've successfully received your inquiry. Our team will review your message and get back to you within 24 hours.", "",
    "We appreciate your interest and look forward to connecting with you.", "",
    "Best regards,",
    "Team Fixly 247",
    "info@fixly247.site",
    "https://fixly247.site",
  ].join("\n");

  const html = [
    '<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.65;color:#122338;max-width:600px;margin:0 auto">',
    '<div style="padding:18px 24px;background:#061a31;color:#ffffff;font-size:20px;font-weight:700">Fixly 247</div>',
    '<div style="padding:24px">',
    "<p>" + escapeHtml(greeting) + "</p>",
    "<p>Thank you for reaching out to Fixly 247!</p>",
    "<p>We've successfully received your inquiry. Our team will review your message and get back to you within <strong>24 hours</strong>.</p>",
    "<p>We appreciate your interest and look forward to connecting with you.</p>",
    "<p>Best regards,<br><strong>Team Fixly 247</strong><br>",
    '<a href="mailto:info@fixly247.site">info@fixly247.site</a><br>',
    '<a href="https://fixly247.site">fixly247.site</a></p>',
    "</div></div>",
  ].join("");

  try {
    const sent = await httpFetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Fixly 247 <info@fixly247.site>",
        to: [email],
        reply_to: "info@fixly247.site",
        subject: "We've Received Your Inquiry - Fixly 247",
        html,
        text,
      }),
    });

    if (!sent.ok) {
      // Never log the API key, form contents, or customer address.
      const detail = await sent.json().catch(() => ({})) as { name?: unknown };
      const reason = typeof detail.name === "string" && /^[a-z_]{1,60}$/.test(detail.name) ? detail.name : "unknown";
      console.error("Fixly inquiry confirmation: Resend returned HTTP", sent.status, reason);
      return "provider_error";
    }
    return "queued";
  } catch {
    console.error("Fixly inquiry confirmation: network error");
    return "provider_error";
  }
}

/**
 * Process the real inquiry through Formspree, then send a confirmation email.
 * This endpoint intentionally does not accept an arbitrary "send email" request:
 * only a validated inquiry successfully accepted by Formspree triggers Resend.
 */
export async function handleInquiry(
  request: Request,
  env: Env,
  _context: WorkerContext,
  httpFetch: typeof fetch = fetch,
): Promise<Response> {
  if (request.method !== "POST") return response(405, { ok: false, error: "Method not allowed" });
  const origin = request.headers.get("Origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return response(403, { ok: false, error: "Forbidden" });
  }
  const fetchSite = request.headers.get("Sec-Fetch-Site");
  if (fetchSite && fetchSite !== "same-origin") {
    return response(403, { ok: false, error: "Forbidden" });
  }
  const contentType = request.headers.get("Content-Type") || "";
  if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
    return response(415, { ok: false, error: "JSON required" });
  }
  const byteLength = Number(request.headers.get("Content-Length") || "0");
  if (byteLength > MAX_BODY_SIZE) return response(413, { ok: false, error: "Too large" });

  let value: unknown;
  try {
    const body = await request.text();
    if (body.length > MAX_BODY_SIZE) return response(413, { ok: false, error: "Too large" });
    value = JSON.parse(body);
  } catch {
    return response(400, { ok: false, error: "Invalid JSON" });
  }
  const inquiry = isRecord(value) ? parseEnquiry(value) : null;
  if (!inquiry) return response(400, { ok: false, error: "Invalid enquiry" });

  let submitted: Response;
  try {
    submitted = await httpFetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        // Preserve the verified site origin when forwarding the browser submission.
        "Referer": new URL("/", origin).href,
        "Origin": origin,
        "Accept": "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(buildFormspreePayload(inquiry)),
    });
  } catch {
    console.error("Fixly inquiry: could not connect to Formspree");
    return response(502, { ok: false, error: "Inquiry could not be sent" });
  }
  if (!submitted.ok) {
    console.error("Fixly inquiry: Formspree returned HTTP " + submitted.status);
    return response(502, { ok: false, error: "Inquiry could not be sent" });
  }

  const apiKey = env?.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("Fixly inquiry: RESEND_API_KEY missing from production runtime");
    return response(200, { ok: true, confirmation: "not_configured" });
  }
  const confirmation = await sendConfirmation(inquiry.fullName, inquiry.email, apiKey, httpFetch);
  return response(200, { ok: true, confirmation });
}
