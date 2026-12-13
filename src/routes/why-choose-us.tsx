import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { FxLink } from "@/components/site/FxButton";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";
import { REASONS } from "@/lib/site";

export const Route = createFileRoute("/why-choose-us")({
  head: () => ({
    meta: [
      { title: "Why Choose Fixly 247 | Flexible Outsourced Support" },
      { name: "description", content: "See why growing businesses may choose Fixly 247 for flexible outsourced customer support, clear communication and service built around their needs." },
      { property: "og:title", content: "Why Choose Fixly 247 | Flexible Outsourced Support" },
      { property: "og:description", content: "See why growing businesses may choose Fixly 247 for flexible outsourced customer support, clear communication and service built around their needs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WhyChooseUsPage,
});

const WHY_OUTSOURCE = [
  {
    title: "You get time back.",
    text: "Replying to customers, returning calls and chasing follow-ups adds up. Handing it over frees your hours for sales, operations and planning.",
  },
  {
    title: "You add support without hiring a team.",
    text: "Recruiting, training and managing support staff is a project in itself. Outsourcing lets you scale up or down as your needs change.",
  },
  {
    title: "Customers hear from you consistently.",
    text: "We agree your tone and key information at the start, so customers get clear, courteous answers whoever handles the conversation.",
  },
];

function WhyChooseUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Why choose us"
        title={
          <>
            Why Businesses Outsource <span className="display-accent">Fixly 247</span>
          </>
        }
      >
        <p>
          Outsourcing customer support means trusting someone with the way your customers see you.
          Here is what we offer, and how we approach it.
        </p>
      </PageHero>
      <section className="container-site" aria-label="Benefits of outsourcing">
        <RevealGroup className="fx-reasons-lead mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {WHY_OUTSOURCE.map((w) => (
            <RevealItem key={w.title} className="border-t-2 border-primary pt-6">
              <h3 className="text-xl font-bold">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{w.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="Our reasons" title="What working with us looks like" />
          <RevealGroup className="fx-reasons-list mt-10 grid gap-x-16 md:grid-cols-2">
            {REASONS.map((r) => (
              <RevealItem key={r.title} className="rule-item flex gap-5">
                <r.icon className="mt-1 size-6 shrink-0 text-primary" strokeWidth={1.6} />
                <div>
                  <h3 className="text-xl font-bold">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{r.description}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-10 flex flex-wrap gap-6">
            <Link to="/services" className="text-link">Our services <ArrowUpRight className="size-4" /></Link>
            <Link to="/" hash="how-it-works" className="text-link">How it works <ArrowUpRight className="size-4" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section bg-tint">
        <div className="container-site">
          <Reveal className="mx-auto max-w-4xl">
            <p className="eyebrow">Our commitment</p>
            <h2 className="mt-6 text-3xl font-extrabold leading-tight md:text-5xl">
              We treat your customers as we would{" "}
              <span className="display-accent">want ours treated</span>
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              Every customer conversation reflects on your business. We take that seriously, and we
              aim to handle each one with care, respect and professionalism. If we are unsure about
              something, we check with you rather than guess.
            </p>
            <div className="mt-10">
              <FxLink to="/contact" variant="navy">Request a Quote</FxLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
