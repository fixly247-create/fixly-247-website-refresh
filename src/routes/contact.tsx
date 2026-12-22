import { createFileRoute } from "@tanstack/react-router";
import { Bot, Mail, Phone } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { WhatsAppIcon } from "@/components/site/BrandIcons";
import { SocialLinks } from "@/components/site/SocialLinks";
import {
  FORMSPREE_ENDPOINT,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { CONTACT, SERVICES, SOCIAL_LINKS } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    
    links: [{ rel: "canonical", href: "https://fixly247.site/contact" }],
    meta: [
      { title: "Contact Fixly 247 | Get a Custom Outsourcing Quote" },
      { name: "description", content: "Contact Fixly 247 to discuss your customer support, call center, virtual receptionist, and sales outsourcing requirements. Request a custom quote." },
      { property: "og:title", content: "Contact Fixly 247 | Get a Custom Outsourcing Quote" },
      { property: "og:description", content: "Contact Fixly 247 to discuss your customer support, call center, virtual receptionist, and sales outsourcing requirements. Request a custom quote." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const EMPTY: Enquiry = { fullName: "", email: "", phone: "", company: "", services: [], message: "" };
const SERVICE_OPTIONS = [...SERVICES.map(service => service.title), "Multiple Services", "Not Sure Yet"];


function ContactPage() {
  return (
    <div className="fx-contact">
      <div className="fx-contact__container">
        <section className="fx-contact__intro" aria-labelledby="fx-contact-heading">
          <h1 id="fx-contact-heading">Let's talk about your business.</h1>
          <p>
            Tell us about your goals, your customers, and the challenges you're facing. We'll help you explore the right combination of services for your business.
          </p>
        </section>

        <section className="fx-contact__layout" aria-label="Get in touch with Fixly 247">
          <aside className="fx-contact__left" aria-label="Contact details">
            <div className="fx-contact__cards">
              <a data-scroll-reveal className="fx-contact__card" href={CONTACT.emailHref}>
                <span className="fx-contact__card-icon"><Mail size={18} aria-hidden="true" /></span>
                <span className="fx-contact__card-label">Email Us</span>
                <span className="fx-contact__card-value">{CONTACT.email}</span>
              </a>
              <a data-scroll-reveal className="fx-contact__card" href={CONTACT.phoneHref}>
                <span className="fx-contact__card-icon"><Phone size={18} aria-hidden="true" /></span>
                <span className="fx-contact__card-label">Call Us</span>
                <span className="fx-contact__card-value">{CONTACT.phoneDisplay}</span>
              </a>
              <a data-scroll-reveal className="fx-contact__card" href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
                <span className="fx-contact__card-icon"><WhatsAppIcon /></span>
                <span className="fx-contact__card-label">WhatsApp</span>
                <span className="fx-contact__card-value">{CONTACT.whatsappDisplay}</span>
              </a>
              <div data-scroll-reveal className="fx-contact__bot" aria-label="Contact form assistant">
                <span className="fx-contact__bot-icon" aria-hidden="true"><Bot size={29} strokeWidth={1.7}/></span>
                <span className="fx-contact__bot-copy">Hi there! 👋 How can we help your business?</span>
                <a className="quote-action quote-action--light" href="#contact-form">Let's get started!</a>
              </div>
            </div>
            <figure data-scroll-reveal className="fx-contact__photo">
              <img
                src="https://images.unsplash.com/photo-1584116573363-8de6d6bcac78?auto=format&fit=crop&w=1000&q=82"
                alt="People walking along a sunlit city street in warm golden-hour light"
                width={1000}
                height={640}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div data-scroll-reveal className="fx-contact__social">
              <span>Get in touch</span>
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
      <h2 className="text-2xl font-extrabold md:text-3xl">Request a custom quote.</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Share a few details about your business and the services you're interested in. Our team will review your requirements and prepare a personalized proposal.
      </p>
      <p className="mt-2 text-sm font-semibold text-foreground">
        No obligation. Just a conversation about what your business needs.
      </p>

      <div data-scroll-reveal className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Full Name" required error={errors.fullName}>
          <input id="f-fullName" name="name" className="field" autoComplete="name" value={values.fullName} onChange={set("fullName")} aria-invalid={!!errors.fullName} placeholder="Enter your full name" />
        </Field>
        <Field id="email" label="Business Email" required error={errors.email}>
          <input id="f-email" name="email" type="email" className="field" autoComplete="email" value={values.email} onChange={set("email")} aria-invalid={!!errors.email} placeholder="name@company.com" />
        </Field>
        <Field id="company" label="Company Name">
          <input id="f-company" name="company" className="field" autoComplete="organization" value={values.company} onChange={set("company")} placeholder="Enter your company name" />
        </Field>
        <Field id="phone" label="Phone Number" error={errors.phone}>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" className="field" value={values.phone} onChange={set("phone")} aria-invalid={!!errors.phone} placeholder="Enter your phone number" />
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
          <textarea id="f-message" name="message" rows={5} className="field resize-y" value={values.message} onChange={set("message")} aria-invalid={!!errors.message} placeholder="Tell us about your business, expected workload, preferred coverage hours, or any specific challenges you'd like us to help solve." />
        </Field>
      </div>

      <div data-scroll-reveal className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button className="quote-action quote-action--block" type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send Inquiry"}
        </button>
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
            {status === "received" ? "Your inquiry was received. We could not send the automatic confirmation email. Our team will follow up." : "Thank you for reaching out! We've received your inquiry. Our team will review your requirements and get in touch to discuss the next steps."}
          </p>
        )}
        {status === "error" && (
          <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm font-semibold text-destructive">
            We couldn't submit your inquiry. Please try again or contact us directly at{" "}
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
