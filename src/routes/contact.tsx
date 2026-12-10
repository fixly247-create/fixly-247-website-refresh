import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, Send } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { WhatsAppIcon } from "@/components/site/BrandIcons";
import { FxButton } from "@/components/site/FxButton";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SocialLinks } from "@/components/site/SocialLinks";
import {
  buildFormspreePayload,
  FORMSPREE_ENDPOINT,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { CONTACT, SOCIAL_LINKS } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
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


const COUNTRY_DIAL_CODES = "AF:93,AX:358,AL:355,DZ:213,AS:1,AD:376,AO:244,AI:1,AG:1,AR:54,AM:374,AW:297,AU:61,AT:43,AZ:994,BS:1,BH:973,BD:880,BB:1,BY:375,BE:32,BZ:501,BJ:229,BM:1,BT:975,BO:591,BQ:599,BA:387,BW:267,BR:55,IO:246,VG:1,BN:673,BG:359,BF:226,BI:257,KH:855,CM:237,CA:1,CV:238,KY:1,CF:236,TD:235,CL:56,CN:86,CX:61,CC:61,CO:57,KM:269,CG:242,CD:243,CK:682,CR:506,CI:225,HR:385,CU:53,CW:599,CY:357,CZ:420,DK:45,DJ:253,DM:1,DO:1,EC:593,EG:20,SV:503,GQ:240,ER:291,EE:372,SZ:268,ET:251,FK:500,FO:298,FJ:679,FI:358,FR:33,GF:594,PF:689,GA:241,GM:220,GE:995,DE:49,GH:233,GI:350,GR:30,GL:299,GD:1,GP:590,GU:1,GT:502,GG:44,GN:224,GW:245,GY:592,HT:509,HN:504,HK:852,HU:36,IS:354,IN:91,ID:62,IR:98,IQ:964,IE:353,IM:44,IL:972,IT:39,JM:1,JP:81,JE:44,JO:962,KZ:7,KE:254,KI:686,XK:383,KW:965,KG:996,LA:856,LV:371,LB:961,LS:266,LR:231,LY:218,LI:423,LT:370,LU:352,MO:853,MG:261,MW:265,MY:60,MV:960,ML:223,MT:356,MH:692,MQ:596,MR:222,MU:230,YT:262,MX:52,FM:691,MD:373,MC:377,MN:976,ME:382,MS:1,MA:212,MZ:258,MM:95,NA:264,NR:674,NP:977,NL:31,NC:687,NZ:64,NI:505,NE:227,NG:234,NU:683,NF:672,KP:850,MK:389,MP:1,NO:47,OM:968,PK:92,PW:680,PS:970,PA:507,PG:675,PY:595,PE:51,PH:63,PL:48,PT:351,PR:1,QA:974,RE:262,RO:40,RU:7,RW:250,BL:590,SH:290,KN:1,LC:1,MF:590,PM:508,VC:1,WS:685,SM:378,ST:239,SA:966,SN:221,RS:381,SC:248,SL:232,SG:65,SX:1,SK:421,SI:386,SB:677,SO:252,ZA:27,KR:82,SS:211,ES:34,LK:94,SD:249,SR:597,SJ:47,SE:46,CH:41,SY:963,TW:886,TJ:992,TZ:255,TH:66,TL:670,TG:228,TK:690,TO:676,TT:1,TN:216,TR:90,TM:993,TC:1,TV:688,VI:1,UG:256,UA:380,AE:971,GB:44,US:1,UY:598,UZ:998,VU:678,VA:39,VE:58,VN:84,WF:681,EH:212,YE:967,ZM:260,ZW:263".split(",").map((item) => {
  const [iso, code] = item.split(":");
  return { iso, dial: `+${code}` };
});

function PhoneWithCountryCode({
  value,
  onChange,
  invalid,
}: {
  value: string;
  onChange: (phone: string) => void;
  invalid: boolean;
}) {
  const [countryIso, setCountryIso] = useState("US");
  const [isOpen, setIsOpen] = useState(false);
  const selected = COUNTRY_DIAL_CODES.find((country) => country.iso === countryIso)!;
  const localNumber = value.startsWith(`${selected.dial} `)
    ? value.slice(selected.dial.length + 1)
    : value;

  const flag = (iso: string) => `https://flagcdn.com/w40/${iso.toLowerCase()}.png`;

  return (
    <div className="relative flex min-w-0 gap-2"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}>
      <button
        type="button"
        aria-label={`Select country calling code, current ${countryIso} ${selected.dial}`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={() => setIsOpen((open) => !open)}
        className="field !w-[112px] !px-2 flex shrink-0 items-center justify-center gap-2"
      >
        <img src={flag(countryIso)} width={24} height={16} alt="" className="h-4 w-6 shrink-0 rounded-sm object-cover" />
        <span className="whitespace-nowrap text-sm">{selected.dial}</span>
        <span className="text-xs" aria-hidden="true">⌄</span>
      </button>
      <input
        id="f-phone"
        name="phone"
        type="tel"
        autoComplete="tel-national"
        inputMode="tel"
        value={localNumber}
        onChange={(event) => {
          const next = event.target.value;
          onChange(next.trim() ? `${selected.dial} ${next}` : "");
        }}
        aria-invalid={invalid}
        className="field min-w-0 flex-1"
        placeholder="Local number"
      />
      {isOpen && (
        <div role="listbox" aria-label="Country calling codes"
          className="absolute left-0 top-full z-50 mt-1 max-h-64 w-44 overflow-y-auto rounded-xl border border-input bg-background p-1 shadow-xl">
          {COUNTRY_DIAL_CODES.map(({ iso, dial }) => (
            <button
              key={iso}
              type="button"
              role="option"
              aria-selected={iso === countryIso}
              aria-label={`${iso} ${dial}`}
              onClick={() => {
                const nextLocal = localNumber.trim();
                setCountryIso(iso);
                onChange(nextLocal ? `${dial} ${nextLocal}` : "");
                setIsOpen(false);
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-accent focus:bg-accent focus:outline-none"
            >
              <img src={flag(iso)} width={24} height={16} loading="lazy" alt="" className="h-4 w-6 rounded-sm object-cover" />
              <span>{dial}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={
          <>
            Let’s Talk About <span className="display-accent">Your Support Needs</span>
          </>
        }
      >
        <p>
          Tell us a little about your business and what you would like help with. We will discuss your
          requirements and prepare a quotation based on the services you need.
        </p>
      </PageHero>

      <section className="section">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <aside className="on-dark relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#071e36] p-7 shadow-[0_20px_60px_-40px_rgba(3,20,40,0.45)] md:p-9">
              <div className="mb-8">
                <div className="mb-4 h-1 w-9 rounded-full bg-[#33c6c0]" aria-hidden="true" />
                <h2 className="text-2xl font-extrabold tracking-tight">Reach out to us</h2>
                <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">We're just a message away.</p>
              </div>
              <div className="divide-y divide-white/10 border-y border-white/10">
                <a href={CONTACT.phoneHref} className="group flex items-center gap-4 rounded-none py-5 transition-colors hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33c6c0]">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#33c6c0]/20 bg-[#33c6c0]/10 text-[#58ddd5]">
                    <Phone className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-on-dark-muted">Phone</span>
                    <span className="mt-1 block font-semibold tracking-tight text-white">{CONTACT.phoneDisplay}</span>
                  </span>
                </a>
                <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-none py-5 transition-colors hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33c6c0]">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#33c6c0]/20 bg-[#33c6c0]/10 text-[#58ddd5]">
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-on-dark-muted">WhatsApp</span>
                    <span className="mt-1 block font-semibold tracking-tight text-white">{CONTACT.whatsappDisplay}</span>
                  </span>
                </a>
                <a href={CONTACT.emailHref} className="group flex items-center gap-4 rounded-none py-5 transition-colors hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33c6c0]">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#33c6c0]/20 bg-[#33c6c0]/10 text-[#58ddd5]">
                    <Mail className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-on-dark-muted">Email</span>
                    <span className="mt-1 block break-all font-semibold tracking-tight text-white">{CONTACT.email}</span>
                  </span>
                </a>
              </div>
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-dark-muted">Follow &amp; message us</p>
                <SocialLinks className="mt-4" />
              </div>
            </aside>
          </Reveal>

          <Reveal delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function EnquiryForm() {
  const [values, setValues] = useState<Enquiry>(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "invalid" | "sending" | "sent" | "error">("idle");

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
        body: JSON.stringify(buildFormspreePayload(values)),
      });
      if (!res.ok) throw new Error(String(res.status));
      setValues(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form noValidate onSubmit={onSubmit} action={FORMSPREE_ENDPOINT} method="POST" className="card-fx p-7 md:p-10">
      <h2 className="text-2xl font-extrabold md:text-3xl">Discuss your requirements</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Share your company, the services you are interested in and anything you are unsure about.
        “Not sure yet” is a perfectly good answer.
      </p>
      <p className="mt-2 text-sm font-semibold text-foreground">
        Pricing is by custom quotation, based on the services and support you need.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Full Name" required error={errors.fullName}>
          <input id="f-fullName" name="name" className="field" autoComplete="name" value={values.fullName} onChange={set("fullName")} aria-invalid={!!errors.fullName} placeholder="Your full name" />
        </Field>
        <Field id="email" label="Email" required error={errors.email}>
          <input id="f-email" name="email" type="email" className="field" autoComplete="email" value={values.email} onChange={set("email")} aria-invalid={!!errors.email} placeholder="you@company.com" />
        </Field>
        <Field id="phone" label="Phone Number" error={errors.phone}>
          <PhoneWithCountryCode value={values.phone} invalid={!!errors.phone} onChange={(phone) => {
            setValues((current) => ({ ...current, phone }));
            if (errors.phone) setErrors((current) => ({ ...current, phone: undefined }));
          }} />
        </Field>
        <Field id="company" label="Company Name">
          <input id="f-company" name="company" className="field" autoComplete="organization" value={values.company} onChange={set("company")} placeholder="Your company" />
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
        <FxButton type="submit" variant="teal" icon={<Send />} disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send Enquiry"}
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
        {status === "sent" && (
          <p className="rounded-xl border border-primary/30 bg-accent p-4 text-sm text-accent-foreground">
            Thank you for getting in touch. We will review your enquiry and reply to discuss your requirements.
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
