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

/* Outcome-led service groups; exact coverage is agreed with each business. */
const services = [
  {
    category: "Phone, live chat & email",
    title: "Every Hello Deserves an Answer",
    description:
      "Customers reach out in different ways. We handle the calls, chats and emails you choose, with real people representing your brand.",
    example:
      "From a missed call about a service to a question in your website chat, we follow your answers, tone and escalation rules to keep the conversation moving.",
  },
  {
    category: "Bookings & scheduling",
    title: "Bookings Without the Back-and-Forth",
    description:
      "A cleaning visit, a consultation or a service appointment: we help book, confirm and reschedule the details around your calendar and process.",
    example:
      "For a cleaning business, that might mean responding to appointment requests, confirming available times and helping customers move a booking when plans change.",
  },
  {
    category: "E-commerce & order care",
    title: "From Order Placed to Peace of Mind",
    description:
      "We help shoppers find answers about products, order updates, deliveries and returns, following the information and policies you provide.",
    example:
      "A customer asking 'Where is my order?' gets a clear update or an agreed next step. Requests requiring a refund decision or special approval go back to your team.",
  },
  {
    category: "Customer follow-ups & callbacks",
    title: "The Follow-Up That Doesn't Get Forgotten",
    description:
      "Open questions, callback requests and pending updates need someone to follow through. We help keep those conversations from slipping away.",
    example:
      "We can track agreed follow-ups, send the next update and flag anything that needs your decision, so customers know what happens next.",
  },
  {
    category: "Day-to-day support operations",
    title: "The Quiet Work Behind Great Service",
    description:
      "We take on agreed routine support tasks such as sorting incoming inquiries, coordinating updates and keeping customer requests organized.",
    example:
      "Instead of your team repeatedly checking the same inbox or chasing simple status updates, we can handle the day-to-day coordination within your workflow.",
  },
  {
    category: "Flexible, tailored outsourcing",
    title: "Built Around Your Business, Not a Package",
    description:
      "Need booking help, inbox coverage or a mix of support tasks? We work with you to shape the services, handoffs and channels around your needs.",
    example:
      "A home-service company may start with appointments and calls; an online store may need orders and chat. We discuss your priorities, scope and pricing before starting.",
  },
] as const;

function Services() {
  return (
    <>
      <section className="r-pagehero">
        <div className="r-wrap">
          <span className="r-eyebrow">Our services</span>
          <h1 className="r-title" style={{ marginTop: 18 }}>Customer Support and Outsourcing Services</h1>
          <p className="r-text" style={{ marginTop: 22 }}>
            No two businesses need the same kind of backup. A cleaning company
            might need help with bookings; an online store might need someone
            to handle order questions. Tell us what your customers need, and
            we will shape the support around your processes—with real people
            leading and AI helping where it fits.
          </p>
        </div>
      </section>

      <section className="r-section r-section--white r-services" aria-label="Support services">
        <div className="r-wrap r-service-list">
          {services.map((service, index) => (
            <article className="r-service-row" key={service.title}>
              <span className="r-eyebrow">{String(index + 1).padStart(2, "0")}</span>
              <div className="r-service-row__title">
                <span className="r-service-row__category">{service.category}</span>
                <h3>{service.title}</h3>
              </div>
              <p>{service.description}</p>
              <details>
                <summary>What this could look like</summary>
                <p style={{ marginTop: 12 }}>{service.example}</p>
              </details>
            </article>
          ))}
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
