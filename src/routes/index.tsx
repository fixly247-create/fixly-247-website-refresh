import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PhoneChat } from "@/components/site/PhoneChat";
import illustrationSrc from "@/assets/customer-service-illustration.jpg";
import { FxLink } from "@/components/site/FxButton";
import { Reveal, RevealGroup, RevealItem, introChild, introParent } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CLIENTS, SERVICES, STEPS } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Customer Support Outsourcing Company | Fixly 247" },
      { name: "description", content: "Fixly 247 provides outsourced customer support for growing businesses: email, live chat, phone support, scheduling and lead generation. Request a quote." },
      { property: "og:title", content: "Customer Support Outsourcing Company | Fixly 247" },
      { property: "og:description", content: "Fixly 247 provides outsourced customer support for growing businesses: email, live chat, phone support, scheduling and lead generation. Request a quote." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const ease = [0.22, 1, 0.36, 1] as const;

function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <OurSolutions />
      <WhyOutsource />
      <HowItWorks />
      <OurClients />
      <ClosingCta />
    </>
  );
}

function Hero() {
  return (
    <section className="bg-hero on-dark hero-offset" data-header-tone="dark">
      <div className="container-site grid gap-14 pb-20 pt-14 md:pb-28 md:pt-20 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:pb-32">
        <motion.div variants={introParent} initial="hidden" animate="show">
          <motion.p variants={introChild} className="eyebrow">Customer support outsourcing</motion.p>
          <motion.h1 variants={introChild} className="mt-6 text-[2.6rem] font-extrabold leading-[1.03] sm:text-6xl lg:text-[4.4rem]">
            Outsourced Customer Support for{" "}
            <span className="display-accent">Growing Businesses</span>
          </motion.h1>
          <motion.p variants={introChild} className="mt-7 max-w-xl text-lg leading-relaxed text-on-dark-muted">
            Fixly 247 handles your customer emails, live chats and phone calls remotely, so you and
            your team can get on with running the business. We work with companies, startups and
            entrepreneurs, and we set up support around the way your business already works.
          </motion.p>
          <motion.p variants={introChild} className="mt-4 max-w-xl font-semibold text-on-dark">
            Your customers get a real person who knows your business.
          </motion.p>
          <motion.div variants={introChild} className="mt-10 flex flex-wrap gap-4">
            <FxLink to="/contact" variant="teal">
              Request a Quote
            </FxLink>
            <FxLink to="/services" variant="ghost-dark">
              Explore Our Services
            </FxLink>
          </motion.div>
        </motion.div>

        <motion.div
          className="lg:self-center"
          initial={{ opacity: 0, y: 40, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          transition={{ delay: 0.55, duration: 1.1, ease }}
        >
          <div className="float-soft">
          <PhoneChat />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="section bg-card">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal effect="image" className="order-2 lg:order-1">
          <img
            src={illustrationSrc}
            alt="Illustration of a friendly customer support agent helping customers by email, chat and phone"
            className="mx-auto w-full max-w-xl"
            loading="lazy"
            width={1920}
            height={1152}
          />
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading eyebrow="Meet Fixly 247" title="An extension of your team, not another vendor">
            <p>
              Fixly 247 is a remote customer support and business outsourcing provider. We answer
              your customers’ emails, chats and calls, book appointments and follow up with leads,
              using your tone and your way of doing things.
            </p>
            <p>
              Support usually becomes a problem when it starts taking time away from running the
              business. If that sounds familiar, we can take over part of the workload or most of it.
            </p>
          </SectionHeading>
          <Reveal delay={0.1} className="mt-8">
            <Link to="/about" className="text-link">
              More about us <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function OurSolutions() {
  return (
    <section className="section">
      <div className="container-site">
        <SectionHeading eyebrow="What we offer" title="Support for every way your customers get in touch">
          <p>Start with one service or combine several. Each is explained in full on the Services page.</p>
        </SectionHeading>
        <Reveal effect="zoom" delay={0.1} className="mt-12">
          <ServiceShowcase />
        </Reveal>
        <Reveal delay={0.15} className="mt-10">
          <FxLink to="/services" variant="navy">View All Services</FxLink>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceShowcase() {
  const [active, setActive] = useState(0);
  const s = SERVICES[active]!;
  const desc = s.summary.charAt(0).toUpperCase() + s.summary.slice(1);
  return (
    <div className="svc-show">
      <ul className="svc-show__list" role="tablist" aria-label="Our services">
        {SERVICES.map((x, i) => (
          <li key={x.title}>
            <button
              type="button" role="tab" aria-selected={i === active} aria-controls="svc-panel"
              className="svc-show__item" data-active={i === active || undefined}
              onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
            >
              {i === active && <motion.span layoutId="svc-indicator" className="svc-show__indicator" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="svc-show__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="svc-show__title">{x.title}</span>
              <ArrowUpRight className="svc-show__arrow size-4" />
            </button>
          </li>
        ))}
      </ul>
      <div id="svc-panel" role="tabpanel" className="svc-show__panel on-dark" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={s.title} className="relative z-10 flex h-full flex-col"
            initial={{ opacity: 0, x: 28, filter: "blur(6px)" }} animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -20, filter: "blur(6px)" }} transition={{ duration: 0.45, ease }}>
            <motion.span className="svc-show__icon" initial={{ scale: 0.6, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.05 }}>
              <s.icon className="size-9" strokeWidth={1.6} />
            </motion.span>
            <p className="eyebrow mt-8">Service {String(active + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}</p>
            <h3 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">{s.title}</h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-on-dark-muted">{desc}</p>
            <div className="mt-auto pt-10">
              <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-on-dark underline-offset-4 hover:underline">
                Learn more <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
        <s.icon aria-hidden className="svc-show__ghost" strokeWidth={0.6} />
      </div>
    </div>
  );
}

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

function WhyOutsource() {
  return (
    <section className="section bg-tint">
      <div className="container-site">
        <SectionHeading eyebrow="Why outsource" title="Why businesses outsource customer support" />
        <RevealGroup className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {WHY_OUTSOURCE.map((w) => (
            <RevealItem key={w.title} className="border-t-2 border-primary pt-6">
              <h3 className="text-xl font-bold">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{w.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal delay={0.1} className="mt-10">
          <Link to="/why-choose-us" className="text-link">
            Why choose Fixly 247 <ArrowUpRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="section bg-navy on-dark" data-header-tone="dark">
      <div className="container-site">
        <SectionHeading eyebrow="How it works" title="How outsourcing your customer support works">
          <p className="text-on-dark-muted">
            A clear process, in five steps. Timelines depend on the size and scope of your support
            needs, and we will discuss them with you directly. Pricing is by custom quotation, based
            on your requirements.
          </p>
        </SectionHeading>
        <RevealGroup className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6" stagger={0.08}>
          {STEPS.map((step, i) => (
            <RevealItem key={step.title} className="step-item">
              <span className="step-label">Step {i + 1}</span>
              <h3 className="mt-4 text-lg font-bold text-on-dark">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-on-dark-muted">{step.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-5">
          <p className="text-lg font-semibold text-on-dark">Ready to talk?</p>
          <FxLink to="/contact" variant="teal">Request a Quote</FxLink>
        </Reveal>
      </div>
    </section>
  );
}

function OurClients() {
  // Two identical runs let the strip loop seamlessly; the copy is hidden from screen readers.
  const runs = [0, 1];
  return (
    <section className="section bg-card" aria-labelledby="our-clients">
      <div className="container-site">
        <Reveal>
          <h2 id="our-clients" className="text-center text-3xl font-extrabold leading-tight md:text-5xl">
            Our Clients
          </h2>
        </Reveal>
      </div>
      <Reveal effect="right" delay={0.1} className="logo-marquee mt-12 md:mt-16">
        <div className="logo-marquee__track">
          {runs.map((run) => (
            <ul key={run} className="logo-marquee__run" aria-hidden={run === 1 || undefined}>
              {CLIENTS.map((c) => (
                <li key={c.name} className="logo-marquee__item">
                  <img
                    src={c.src}
                    alt={run === 0 ? c.name : ""}
                    width={c.width}
                    height={c.height}
                    loading="lazy"
                    decoding="async"
                    className={`client-logo client-logo--${c.shape}`}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="section">
      <div className="container-site">
        <Reveal effect="left" className="grid items-end gap-10 md:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">
              Tell us what you need <span className="display-accent">support with</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Share a few details about your business and we will come back with a quotation based on
              the services you need.
            </p>
          </div>
          <div className="md:justify-self-end">
            <FxLink to="/contact" variant="navy">Get a Free Consultation</FxLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
