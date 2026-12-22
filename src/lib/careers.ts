export const POSITIONS = [
  {
    title: "Phone Support Representative",
    about: "Represent businesses through professional phone conversations, helping customers find answers, resolve concerns, and receive the assistance they need.",
    responsibilities: [
      "Handle inbound and outbound customer calls.",
      "Respond to customer inquiries professionally.",
      "Provide accurate product and service information.",
      "Manage complaints and service requests.",
      "Document conversations in CRM systems.",
      "Follow up on outstanding customer issues."
    ],
    requirements: [
      "Minimum one year of relevant customer service experience.",
      "Strong spoken English and active listening skills.",
      "Excellent communication and interpersonal skills.",
      "Familiarity with CRM software.",
      "Strong problem-solving abilities.",
      "Reliable internet connection and a quiet workspace."
    ],
  },
  {
    title: "Email Support Representative",
    about: "Manage customer correspondence, investigate inquiries, and provide accurate written responses that reflect each client's brand and service standards.",
    responsibilities: [
      "Respond to customer emails and support tickets.",
      "Investigate inquiries and provide appropriate solutions.",
      "Manage pending requests and follow-ups.",
      "Document customer interactions accurately.",
      "Follow communication guidelines and policies.",
      "Escalate complex cases when necessary."
    ],
    requirements: [
      "Minimum one year of relevant support experience.",
      "Excellent written English and grammar.",
      "Strong attention to detail.",
      "Effective organization and time management.",
      "Familiarity with email and ticketing systems.",
      "Reliable internet connection and remote workspace."
    ],
  },
  {
    title: "Live Chat Support Representative",
    about: "Assist website visitors and customers through real-time conversations, providing helpful answers and guiding them through their next steps.",
    responsibilities: [
      "Manage incoming live chat conversations.",
      "Answer product and service inquiries.",
      "Assist customers during the purchasing process.",
      "Handle multiple conversations efficiently.",
      "Record customer requests and feedback.",
      "Escalate unresolved issues appropriately."
    ],
    requirements: [
      "Minimum one year of relevant customer support experience.",
      "Excellent written communication skills.",
      "Strong typing speed and accuracy.",
      "Effective multitasking abilities.",
      "Familiarity with live chat platforms.",
      "Reliable internet connection and remote workspace."
    ],
  },
] as const;

export const POSITION_TITLES = POSITIONS.map((p) => p.title) as string[];
export const ENGLISH_LEVELS = ["Basic", "Intermediate", "Advanced", "Fluent", "Native"];
export const AVAILABILITY = ["Immediately", "Within 1 week", "Within 2 weeks", "Within 1 month"];
export const RESUME_BUCKET = "Resumes";
export const MAX_RESUME_BYTES = 10 * 1024 * 1024;
export const RESUME_EXTENSIONS = ["pdf", "doc", "docx"];

export type Application = {
  full_name: string; email: string; phone: string; location: string; position: string;
  experience: string; skills: string; english_speaking_level: string; availability: string;
  linkedin: string; portfolio: string; expected_salary: string; voice_note_url: string; privacy_consent: boolean;
};
export type ApplicationErrors = Partial<Record<keyof Application | "resume", string | undefined>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function isUrl(v: string) {
  try { const u = new URL(v); return u.protocol === "https:" || u.protocol === "http:"; } catch { return false; }
}
export function isVocarooUrl(v: string) {
  if (!isUrl(v)) return false;
  const h = new URL(v).hostname.toLowerCase();
  return h === "vocaroo.com" || h.endsWith(".vocaroo.com") || h === "voca.ro";
}
export function resumeError(file: { name: string; size: number } | null): string | undefined {
  if (!file) return "Please upload your resume / CV.";
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!RESUME_EXTENSIONS.includes(ext)) return "Resume must be a PDF, DOC or DOCX file.";
  if (file.size > MAX_RESUME_BYTES) return "Resume must be 10 MB or smaller.";
  return undefined;
}

export function validateApplication(a: Application, file: { name: string; size: number } | null): ApplicationErrors {
  const e: ApplicationErrors = {};
  const req: (keyof Application)[] = ["full_name", "email", "phone", "location", "position", "experience", "skills", "english_speaking_level", "availability", "linkedin", "expected_salary", "voice_note_url"];
  for (const k of req) if (!String(a[k]).trim()) e[k] = "This field is required.";
  if (a.email.trim() && !EMAIL.test(a.email.trim())) e.email = "Please enter a valid email address.";
  if (a.position && !POSITION_TITLES.includes(a.position)) e.position = "Please choose a position.";
  if (a.linkedin.trim() && !isUrl(a.linkedin.trim())) e.linkedin = "Please enter a full URL starting with https://";
  if (a.portfolio.trim() && !isUrl(a.portfolio.trim())) e.portfolio = "Please enter a full URL starting with https://";
  if (a.voice_note_url.trim() && !isVocarooUrl(a.voice_note_url.trim())) e.voice_note_url = "Please paste your Vocaroo link (e.g. https://voca.ro/…).";
  const r = resumeError(file); if (r) e.resume = r;
  if (!a.privacy_consent) e.privacy_consent = "Please accept the privacy consent to continue.";
  return e;
}

export function resumePath(fileName: string, now: number, rand: string) {
  const ext = fileName.split(".").pop()?.toLowerCase() ?? "pdf";
  return `applications/${now}-${rand}.${ext}`;
}
