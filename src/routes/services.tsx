import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://fixly247.site/services" }],
    meta: [
      { title: "Flexible Customer Support & Outsourcing Services | Fixly 247" },
      {
        name: "description",
        content: "Customer support shaped around your business: phone, chat, email, appointments, e-commerce orders, follow-ups and routine operations.",
      },
    ],
  }),
  component: Services,
});

/* Clear, scope-led offerings selected by the Fixly 247 team. */
const services = [
  {
    title: "Call Center Outsourcing",
    description: "Reliable phone support for incoming questions, callbacks and customer requests.",
    details: "Our agents follow your scripts and processes, record inquiries, route urgent cases, and arrange follow-ups as agreed.",
    label: "VOICE SUPPORT",
  },
  {
    title: "Live Chat Support",
    description: "Friendly, real-time website chat that turns questions into clear next steps.",
    details: "We answer product, service, order and booking questions using your knowledge base, tone and escalation rules.",
    label: "REAL-TIME CHAT",
  },
  {
    title: "Email Support",
    description: "Organized inbox management and helpful replies in your brand's voice.",
    details: "We sort incoming messages, respond to routine requests, coordinate follow-ups and flag issues requiring approval.",
    label: "INBOX MANAGEMENT",
  },
  {
    title: "Technical Support",
    description: "First-line assistance when customers need help with products or services.",
    details: "We guide customers through approved troubleshooting steps, document issues and escalate complex technical problems to specialists.",
    label: "CUSTOMER TROUBLESHOOTING",
  },
  {
    title: "IT Help Desk Support",
    description: "A dependable first point of contact for everyday workplace IT requests.",
    details: "We help log, categorize and triage access, device and software support tickets, then coordinate with your IT team where needed.",
    label: "IT REQUESTS & TICKETS",
  },
  {
    title: "AI Customer Service",
    description: "Transform your customer support with secure AI integrations, guided by real people.",
    details: "We can plan AI-assisted responses and routine workflow automation within your approved systems, with appropriate safeguards, handoffs and human oversight.",
    label: "AI-ASSISTED SERVICE",
  },
] as const;

function Services() {
  return (
    <>
      <section className="r-pagehero fx-services-hero">
        <div className="r-wrap">
          <span className="r-eyebrow">Our services</span>
          <div className="fx-services-hero__intro">
            <h1 className="r-title"><span className="fx-services-hero__line">Expertise that connects</span><span className="fx-services-hero__line">strategy with execution</span></h1>
            <p className="r-text">
              Business challenges rarely sit in one department. Fixly 247 brings strategic and
              operational perspectives together so your decisions reinforce one another
              and your organization can move forward with confidence.
            </p>
          </div>
          <figure className="fx-services-hero__image">
            <img
              src="/assets/fixly247-services-hero-4k.webp"
              alt="A customer support workspace with a laptop showing an illustrative Fixly 247 support dashboard"
              width={3840}
              height={2411}
              loading="eager"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="r-section r-section--white fx-services" aria-label="Our six support services">
        <div className="r-wrap">
          <div className="fx-services__grid">
            {services.map((service, index) => (
              <article className="fx-services__card" key={service.title}>
                <div className="fx-services__card-top">
                  <span className="fx-services__number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="fx-services__label">{service.label}</span>
                </div>
                <h2 className="fx-services__title">{service.title}</h2>
                <p className="fx-services__summary">{service.description}</p>
                <details className="fx-services__details">
                  <summary>What's included <span aria-hidden="true">+</span></summary>
                  <p>{service.details}</p>
                </details>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="r-section r-section--cream">
        <div className="r-wrap">
          <span className="r-eyebrow">Tailored support</span>
          <h2 className="r-title" style={{ marginTop: 18 }}>Not sure which services you need?</h2>
          <p className="r-text" style={{ marginTop: 22 }}>
            Tell us which conversations and tasks you need covered. We will
            work through the scope with you and explain what support would involve.
          </p>
          <div className="r-actions">
            <Link className="sv-action" to="/contact">
              <span>Request a Quote</span>
              <span className="sv-action__bubble">
                <Plus size={18} strokeWidth={1.7} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
