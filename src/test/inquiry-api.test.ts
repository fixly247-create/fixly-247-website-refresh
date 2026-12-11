import { describe, expect, it, vi } from "vitest";
import { handleInquiry } from "../lib/inquiry-api";

const data = {
  fullName: "Jamie Example",
  email: "jamie@example.com",
  phone: "",
  company: "Sample Co",
  services: ["Live Chat Support"],
  message: "Can you help with our support?",
};

function makeRequest(body: unknown = data, origin = "https://fixly247.site") {
  return new Request("https://fixly247.site/api/inquiry", {
    method: "POST",
    headers: { "Origin": origin, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("secure inquiry confirmation", () => {
  it("forwards the complete inquiry to Formspree, then confirms Resend acceptance", async () => {
    const pending: Promise<unknown>[] = [];
    const httpFetch = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("formspree.io")) return new Response("{}", { status: 200 });
      if (url.includes("api.resend.com")) return new Response('{"id":"sent"}', { status: 200 });
      throw new Error("Unexpected URL " + url);
    }) as unknown as typeof fetch;
    const result = await handleInquiry(makeRequest(), { RESEND_API_KEY: "test-secret" }, { waitUntil: (task) => pending.push(task) }, httpFetch);
    await Promise.all(pending);
    expect(result.status).toBe(200);
    expect(await result.json()).toEqual({ ok: true, confirmation: "queued" });
    expect(httpFetch).toHaveBeenCalledTimes(2);
    const calls = vi.mocked(httpFetch).mock.calls;
    expect(String(calls[0][0])).toContain("formspree.io");
    expect(JSON.parse(String(calls[0][1]?.body))).toMatchObject({ email: data.email, name: data.fullName });
    expect(String(calls[1][0])).toBe("https://api.resend.com/emails");
    const email = JSON.parse(String(calls[1][1]?.body));
    expect(email.from).toBe("Fixly 247 <info@fixly247.site>");
    expect(email.to).toEqual([data.email]);
  });

  it("does not send a confirmation if Formspree rejects the inquiry", async () => {
    const httpFetch = vi.fn(async () => new Response("{}", { status: 429 })) as unknown as typeof fetch;
    const result = await handleInquiry(makeRequest(), { RESEND_API_KEY: "test-secret" }, {}, httpFetch);
    expect(result.status).toBe(502);
    expect(httpFetch).toHaveBeenCalledTimes(1);
  });

  it("rejects invalid and cross-origin submissions before external calls", async () => {
    const httpFetch = vi.fn() as unknown as typeof fetch;
    const otherOrigin = await handleInquiry(makeRequest(data, "https://external.example"), { RESEND_API_KEY: "test-secret" }, {}, httpFetch);
    const invalid = await handleInquiry(makeRequest({ ...data, email: "not-an-email" }), { RESEND_API_KEY: "test-secret" }, {}, httpFetch);
    expect(otherOrigin.status).toBe(403);
    expect(invalid.status).toBe(400);
    expect(httpFetch).not.toHaveBeenCalled();
  });

  it("preserves Formspree success even if Resend is unavailable", async () => {
    const httpFetch = vi.fn(async (input: RequestInfo | URL) => {
      if (String(input).includes("formspree.io")) return new Response("{}", { status: 200 });
      return new Response("{}", { status: 503 });
    }) as unknown as typeof fetch;
    const result = await handleInquiry(makeRequest(), { RESEND_API_KEY: "test-secret" }, {}, httpFetch);
    expect(result.status).toBe(200);
    expect(await result.json()).toEqual({ ok: true, confirmation: "provider_error" });
  });
});
