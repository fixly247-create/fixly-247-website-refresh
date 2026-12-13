import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Bot, Mail, Phone } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { WhatsAppIcon } from "@/components/site/BrandIcons";
import { SocialLinks } from "@/components/site/SocialLinks";
import { FxButton } from "@/components/site/FxButton";
import {
  FORMSPREE_ENDPOINT,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { CONTACT, SOCIAL_LINKS } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    
    links: [{ rel: "canonical", href: "https://fixly247.site/contact" }],
    meta: [
      { title: "Contact Fixly 247 | Request a Support Quote" },
      { name: "description", content: "Contact Fixly 247 by phone, WhatsApp or email at info@fixly247.site, or send a business enquiry to discuss your customer support needs." },
      { property: "og:title", content: "Contact Fixly 247 | Request a Support Quote" },
      { property: "og:description", content: "Contact Fixly 247 by phone, WhatsApp or email at info@fixly247.site, or send a business enquiry to discuss your customer support needs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const EMPTY: Enquiry = { fullName: "", email: "", phone: "", company: "", services: [], message: "" };
// The enquiry form's options are intentionally kept as they were (approved copy left the form unchanged).
const SERVICE_OPTIONS = [
  "Customer Support",
  "Email Support",
  "Live Chat Support",
  "Ticket Management",
  "Appointment Setting",
  "Business Outsourcing",
  "Not sure yet",
];


function ContactPage() {
  return (
    <div className="fx-contact">
      <div className="fx-contact__container">
        <section className="fx-contact__intro" aria-labelledby="fx-contact-heading">
          <h1 id="fx-contact-heading">Let's Talk About Your Support Needs</h1>
          <p>
            Tell us which customer conversations or tasks you need help with. We will discuss
            the scope, how our team and AI-assisted workflows fit in, and the pricing.
          </p>
        </section>

        <section className="fx-contact__layout" aria-label="Get in touch with Fixly 247">
          <aside className="fx-contact__left" aria-label="Contact details">
            <div className="fx-contact__cards">
              <a className="fx-contact__card" href={CONTACT.emailHref}>
                <span className="fx-contact__card-icon"><Mail size={18} aria-hidden="true" /></span>
                <span className="fx-contact__card-label">Email</span>
                <span className="fx-contact__card-value">{CONTACT.email}</span>
              </a>
              <a className="fx-contact__card" href={CONTACT.phoneHref}>
                <span className="fx-contact__card-icon"><Phone size={18} aria-hidden="true" /></span>
                <span className="fx-contact__card-label">Phone</span>
                <span className="fx-contact__card-value">{CONTACT.phoneDisplay}</span>
              </a>
              <a className="fx-contact__card" href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
                <span className="fx-contact__card-icon"><WhatsAppIcon /></span>
                <span className="fx-contact__card-label">WhatsApp</span>
                <span className="fx-contact__card-value">{CONTACT.whatsappDisplay}</span>
              </a>
              <div className="fx-contact__bot" aria-label="Contact form assistant">
                <span className="fx-contact__bot-icon" aria-hidden="true"><Bot size={29} strokeWidth={1.7}/></span>
                <span className="fx-contact__bot-copy">Need a hand? Let's talk.</span>
                <a className="fx-contact__bot-link" href="#contact-form">
                  Fill out the form <ArrowUpRight size={16} aria-hidden="true"/>
                </a>
              </div>
            </div>
            <figure className="fx-contact__photo">
              <img
                src="https://images.unsplash.com/photo-1584116573363-8de6d6bcac78?auto=format&fit=crop&w=1000&q=82"
                alt="People walking along a sunlit city street in warm golden-hour light"
                width={1000}
                height={640}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="fx-contact__social">
              <span>Connect with us</span>
              <SocialLinks hideWhatsApp />
            </div>
          </aside>
          <EnquiryForm />
        </section>
      </div>
    </div>
  );
}
function EnquiryForm() {
  const [values, setValues] = useState<Enquiry>(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "invalid" | "sending" | "sent" | "received" | "error">("idle");

  const set = (key: keyof Enquiry) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const toggleService = (name: string) => {
    setValues((v) => ({
      ...v,
      services: v.services.includes(name) ? v.services.filter((s) => s !== name) : [...v.services, name],
    }));
    if (errors.services) setErrors((er) => ({ ...er, services: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const errs = validateEnquiry(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setStatus("invalid");
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      // The Worker forwards the inquiry to Formspree before triggering its confirmation email.
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) throw new Error(String(res.status));
      setValues(EMPTY);
      setStatus(result.confirmation && result.confirmation !== "queued" ? "received" : "sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form id="contact-form" noValidate onSubmit={onSubmit} action={FORMSPREE_ENDPOINT} method="POST" className="r-contact-form">
      <h2 className="text-2xl font-extrabold md:text-3xl">Discuss your requirements</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Tell us which customer conversations or tasks you need help with.
        “Not sure yet” is a perfectly good answer.
      </p>
      <p className="mt-2 text-sm font-semibold text-foreground">
        We will discuss your requirements and prepare a quotation based on the services you need.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Full Name" required error={errors.fullName}>
          <input id="f-fullName" name="name" className="field" autoComplete="name" value={values.fullName} onChange={set("fullName")} aria-invalid={!!errors.fullName} placeholder="Your full name" />
        </Field>
        <Field id="email" label="Email" required error={errors.email}>
          <input id="f-email" name="email" type="email" className="field" autoComplete="email" value={values.email} onChange={set("email")} aria-invalid={!!errors.email} placeholder="you@company.com" />
        </Field>
        <Field id="company" label="Company Name">
          <input id="f-company" name="company" className="field" autoComplete="organization" value={values.company} onChange={set("company")} placeholder="Your company" />
        </Field>
        <Field id="phone" label="Phone Number" error={errors.phone}>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" className="field" value={values.phone} onChange={set("phone")} aria-invalid={!!errors.phone} placeholder="Phone number" />
        </Field>
      </div>

      <fieldset className="mt-6" aria-invalid={!!errors.services}>
        <legend className="field-label">
          Services Required <span className="text-destructive">*</span>
        </legend>
        <div className="mt-1 flex flex-wrap gap-2" id="f-services" tabIndex={-1}>
          {SERVICE_OPTIONS.map((name) => (
            <label key={name} className="choice-chip">
              <input
                type="checkbox"
                className="sr-only"
                name="services"
                value={name}
                checked={values.services.includes(name)}
                onChange={() => toggleService(name)}
              />
              {name}
            </label>
          ))}
        </div>
        {errors.services && <p className="field-error">{errors.services}</p>}
      </fieldset>

      <div className="mt-6">
        <Field id="message" label="Message" required error={errors.message}>
          <textarea id="f-message" name="message" rows={5} className="field resize-y" value={values.message} onChange={set("message")} aria-invalid={!!errors.message} placeholder="Tell us about your business and where you need support." />
        </Field>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <FxButton className="fx-ref-button fx-contact__submit" type="submit" icon={<ArrowUpRight size={16} aria-hidden="true" />} disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send Inquiry"}
        </FxButton>
        <p className="text-xs text-muted-foreground">
          <span className="text-destructive">*</span> Required fields
        </p>
      </div>

      <div aria-live="polite" className="mt-5">
        {status === "invalid" && (
          <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm font-semibold text-destructive">
            Please fill in the required fields highlighted above.
          </p>
        )}
        {(status === "sent" || status === "received") && (
          <p className="rounded-xl border border-primary/30 bg-accent p-4 text-sm text-accent-foreground">
            {status === "received" ? "Your inquiry was received. We could not send the automatic confirmation email. Our team will follow up." : "Thank you for getting in touch. We will review your enquiry and reply to discuss your requirements."}
          </p>
        )}
        {status === "error" && (
          <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm font-semibold text-destructive">
            Sorry, your enquiry couldn't be sent. Please try again, or email us at{" "}
            <a className="underline" href={CONTACT.emailHref}>{CONTACT.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean | undefined;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="field-label">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      {children}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
