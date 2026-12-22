import { SERVICES as services } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/services")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://fixly247.site/services" }],
    meta: [
      { title: "Call Center & Customer Support Services | Fixly 247" },
      { name: "description", content: "Explore call center outsourcing, live chat, email support, e-commerce customer service, virtual receptionists, and lead generation solutions." },
      { property: "og:title", content: "Call Center & Customer Support Services | Fixly 247" },
      { property: "og:description", content: "Explore call center outsourcing, live chat, email support, e-commerce customer service, virtual receptionists, and lead generation solutions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <section className="r-pagehero fx-services-hero">
        <div className="r-wrap">
          <span className="r-eyebrow">Our services</span>
          <div className="fx-services-hero__intro">
            <h1 className="r-title"><span className="fx-services-hero__line">Customer Support &amp; Business </span><span className="fx-services-hero__line">Outsourcing Services</span></h1>
            <p className="r-text">
              From answering customer inquiries to generating new business opportunities, we help you manage the conversations and everyday operations that keep your business growing.
            </p>
          </div>
          <figure data-scroll-reveal className="fx-services-hero__image">
            <img
              src="/assets/fixly-services-building.webp"
              alt="Modern curved glass-fronted building with warm light reflecting off its exterior"
              width={1536}
              height={2047}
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
              <article data-scroll-reveal className="fx-services__card" key={service.title}>
                <div className="fx-services__card-top">
                  <span className="fx-services__number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="fx-services__label">{service.label}</span>
                </div>
                <h2 className="fx-services__title">{service.title}</h2>
                <p className="fx-services__summary">{service.description}</p>
                <details className="fx-services__details">
                  <summary>What's included <span aria-hidden="true">+</span></summary>
                  <p>{service.points.map((point) => <span key={point}>• {point}<br /></span>)}</p>
                </details>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="fx-services-next" aria-labelledby="services-next-title">
        <img
          className="fx-services-next__landscape"
          src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2000&q=82"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div data-scroll-reveal className="fx-services-next__content">
          <span className="fx-services-next__label">Next step</span>
          <h2 id="services-next-title">What can we take off your plate?</h2>
          <p>Whether you need help with one service or several, we'll work with you to build a plan around your business, customers, and budget.</p>
          <Link className="quote-action quote-action--light" to="/contact">Request a Proposal</Link>
        </div>
      </section>
    </>
  );
}
