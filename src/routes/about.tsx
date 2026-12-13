import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { FxLink } from "@/components/site/FxButton";
import founderSrc from "@/assets/fixly247-founder.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Fixly 247 | Remote Customer Support Provider" },
      { name: "description", content: "Learn about Fixly 247, a remote customer support and business outsourcing provider working with companies, startups and growing businesses." },
      { property: "og:title", content: "About Fixly 247 | Remote Customer Support Provider" },
      { property: "og:description", content: "Learn about Fixly 247, a remote customer support and business outsourcing provider working with companies, startups and growing businesses." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const PRINCIPLES = [
  {
    title: "We learn your business first.",
    text: "Before we answer a single customer, we need to understand your products or services, your customers and the way you like to communicate.",
  },
  {
    title: "We keep communication clear.",
    text: "Customers should get a straight answer in plain language. If something needs your attention, we pass it on with the details you need.",
  },
  {
    title: "We are honest about scope.",
    text: "We tell you what we can take on and what we cannot, so you know what to expect from the start.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            A Remote Support Partner for <span className="display-accent">Growing Businesses</span>
          </>
        }
      >
        <p>
          Fixly 247 is a customer support and business outsourcing provider. We take on the
          customer-facing work that eats into your day: answering emails and chats, handling calls,
          booking appointments and following up with leads.
        </p>
      </PageHero>

      <section className="section">
        <div className="container-site fx-about-editorial grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <Reveal className="mx-auto w-full max-w-xl lg:max-w-none">
            <figure className="portrait relative overflow-hidden rounded-[1.75rem] border border-teal/15 bg-white shadow-[0_26px_75px_-38px_rgba(1,45,68,.48)]">
              <img
                src={founderSrc}
                alt="The founder of Fixly 247 working at a laptop in an office"
                className="block aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.025] md:aspect-[5/4] lg:aspect-[4/3]"
                width={1451}
                height={1084}
              />
            </figure>
          </Reveal>

          <div>
            <SectionHeading eyebrow="What we do" title="Customer communication, handled for you" />
            <Reveal delay={0.1} className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Businesses bring us in to manage conversations with their customers and prospects,
                remotely and under their own brand. You decide which channels and tasks we take on,
                and we work within the way you already do things.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-8">
              <Link to="/services" className="text-link">
                See our services <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-navy on-dark" data-header-tone="dark">
        <div className="container-site">
          <SectionHeading eyebrow="Our approach" title="How we work" />
          <RevealGroup className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {PRINCIPLES.map((h) => (
              <RevealItem key={h.title} className="step-item">
                <h3 className="text-xl font-bold text-on-dark">{h.title}</h3>
                <p className="mt-3 leading-relaxed text-on-dark-muted">{h.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section">
        <div className="container-site max-w-4xl">
          <SectionHeading eyebrow="Who we work with" title="Companies, startups, entrepreneurs and growing businesses">
            <p>
              Our clients are businesses that want dependable customer communication without building
              a full in-house support team. Some need a single service, such as email replies. Others
              want us to cover several channels.
            </p>
          </SectionHeading>
          <Reveal delay={0.1} className="mt-8">
            <Link to="/" hash="how-it-works" className="text-link">
              How it works <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section bg-tint">
        <div className="container-site">
          <Reveal className="grid items-end gap-10 md:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">Let’s talk about your support needs</h2>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">Tell us how your customers reach you today, and we will explain how we could help.</p>
            </div>
            <div className="md:justify-self-end">
              <FxLink to="/contact" variant="navy">Discuss Your Requirements</FxLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
