import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { FxLink } from "@/components/site/FxButton";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";
import { SERVICES } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Outsourced Customer Support Services | Fixly 247" },
      { name: "description", content: "Customer support outsourcing, phone support, live chat, email, appointment scheduling, lead generation, Shopify and real estate support. Request a quote." },
      { property: "og:title", content: "Outsourced Customer Support Services | Fixly 247" },
      { property: "og:description", content: "Customer support outsourcing, phone support, live chat, email, appointment scheduling, lead generation, Shopify and real estate support. Request a quote." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [main, ...more] = SERVICES;
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Customer Support and <span className="display-accent">Outsourcing Services</span>
          </>
        }
      >
        <p>
          Use one service or combine several. We shape each arrangement around your business, and
          pricing is by custom quotation.
        </p>
      </PageHero>

      <section className="section">
        <div className="container-site">
          {main && (
            <Reveal>
              <article className="service-feature bg-navy on-dark">
                <div>
                  <span className="service-feature__icon"><main.icon className="size-7" strokeWidth={1.6} /></span>
                  <p className="eyebrow mt-6">Main service</p>
                  <h2 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">{main.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-on-dark-muted">{main.description}</p>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-glow">Includes</p>
                  <ul className="mt-4 grid gap-3">
                    {main.points.map((p) => (
                      <li key={p} className="flex gap-3 text-on-dark">
                        <Check className="mt-1 size-4 shrink-0 text-teal-glow" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 font-semibold text-on-dark">{main.benefit}</p>
                  <div className="mt-8">
                    <FxLink to="/contact" variant="teal">{main.cta}</FxLink>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          <h2 className="mt-20 text-3xl font-extrabold leading-tight md:text-4xl">
            More ways we can support your business
          </h2>
          <RevealGroup className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {more.map((s) => (
              <RevealItem key={s.title} className="h-full">
                <article className="service-card card-fx">
                  <span className="icon-chip"><s.icon /></span>
                  <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{s.description}</p>
                  <ul className="mt-5 grid gap-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm font-semibold">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{s.benefit}</p>
                  <Link to="/contact" className="text-link mt-auto self-start pt-6">
                    {s.cta} <ArrowUpRight className="size-4" />
                  </Link>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-16 grid gap-6 rounded-[var(--radius-2xl)] bg-muted p-8 md:grid-cols-[1.6fr_1fr] md:items-center md:p-12">
            <div>
              <h2 className="text-2xl font-extrabold md:text-3xl">Not sure which services you need?</h2>
              <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                Tell us how your customers contact you today and where it is taking up your time. We
                will suggest a combination that fits and prepare a quotation.
              </p>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <FxLink to="/contact" variant="navy">Request a Quote</FxLink>
              <div className="flex gap-5 text-sm">
                <Link to="/" hash="how-it-works" className="text-link">How it works</Link>
                <Link to="/why-choose-us" className="text-link">Why choose us</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
