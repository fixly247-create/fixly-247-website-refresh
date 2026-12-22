import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check, CheckCircle2, Mic } from "lucide-react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import {
  AVAILABILITY, ENGLISH_LEVELS, POSITIONS, RESUME_BUCKET, resumeError, resumePath, validateApplication,
  type Application, type ApplicationErrors,
} from "@/lib/careers";

export const Route = createFileRoute("/careers")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://fixly247.site/careers" }],
    meta: [
      { title: "Remote Customer Service Jobs & Careers | Fixly 247" },
      { name: "description", content: "Explore remote career opportunities in phone support, email management, and live chat customer service. Join the Fixly 247 team." },
      { property: "og:title", content: "Remote Customer Service Jobs & Careers | Fixly 247" },
      { property: "og:description", content: "Explore remote career opportunities in phone support, email management, and live chat customer service. Join the Fixly 247 team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CareersPage,
});

const EMPTY: Application = {
  full_name: "", email: "", phone: "", location: "", position: "", experience: "", skills: "",
  english_speaking_level: "", availability: "", linkedin: "", portfolio: "", expected_salary: "",
  voice_note_url: "", privacy_consent: false,
};

function CareersPage() {
 const [position,setPosition]=useState("");
 const apply=(title:string)=>setPosition(title);
 return <>
  <section className="r-pagehero"><div className="r-wrap"><span className="r-eyebrow">Careers</span><h1 className="r-title" style={{marginTop:18}}>Build your career with Fixly 247.</h1><p className="r-text" style={{marginTop:22}}>Bring your communication skills, curiosity, and passion for helping people to a remote team supporting businesses and their customers. <a href="#positions">View Open Positions</a></p></div></section>
  <section className="r-section r-section--white"><div className="r-wrap r-two" style={{alignItems:"start"}}>
   <div data-scroll-reveal><span className="r-eyebrow">Life at Fixly 247</span><h2 style={{font:"500 32px var(--serif)",marginTop:13}}>Great service starts with great people.</h2><p className="r-text" style={{marginTop:15}}>At Fixly 247, we believe every team member plays a meaningful role in the customer experience. We're building a collaborative environment where people can develop their skills, take ownership of their work, and contribute to the success of the businesses we support.</p></div>
   <div data-scroll-reveal><span className="r-eyebrow">The opportunities</span><h2 style={{font:"500 32px var(--serif)",marginTop:13}}>Work remotely. Make an impact.</h2><p className="r-text" style={{marginTop:15}}>We welcome individuals who communicate confidently, enjoy solving problems, and take pride in helping others. Explore opportunities to build practical experience in customer service, communication, and business outsourcing from your own workspace.</p></div>
  </div></section>
  <section className="r-section r-section--cream" id="positions"><div className="r-wrap"><span className="r-eyebrow">Available positions</span><h2 data-scroll-reveal className="r-title" style={{margin:"15px 0 18px"}}>Find your role.</h2><p className="r-text" style={{marginBottom:36}}>Explore our remote career opportunities. Compensation depends on experience, skills, and the responsibilities of each position.</p>
   <div className="fx-careers-roles">{POSITIONS.map((p,i)=><article data-scroll-reveal className="card-fx flex h-full flex-col" key={p.title}>
    <span className="r-eyebrow">Remote · 0{i+1}</span><h3 style={{margin:"18px 0 10px"}}>{p.title}</h3><p>{p.about}</p><List title="Key Responsibilities" items={p.responsibilities}/><List title="Requirements" items={p.requirements}/><div style={{marginTop:"auto",paddingTop:25}}><button type="button" className="quote-action quote-action--light" onClick={()=>apply(p.title)}>Apply Now</button></div>
   </article>)}</div>
  </div></section>
  <Dialog open={Boolean(position)} onOpenChange={(open)=>{if(!open)setPosition("");}}>
   <DialogContent className="fx-careers-dialog" aria-describedby="fx-careers-dialog-description">
    <DialogHeader className="fx-careers-dialog__header">
     <span className="r-eyebrow">Applying for</span>
     <DialogTitle className="fx-careers-dialog__title">{position}</DialogTitle>
     <DialogDescription id="fx-careers-dialog-description">Complete your application for this position. Fields marked * are required.</DialogDescription>
    </DialogHeader>
    {position && <ApplicationForm key={position} position={position}/>}
   </DialogContent>
  </Dialog>
 </>;
}
function List({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="mt-5">
      <h4 className="text-sm font-bold">{title}</h4>
      <ul className="mt-2 grid gap-2 text-sm text-muted-foreground">
        {items.map((t) => (
          <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{t}</li>
        ))}
      </ul>
    </div>
  );
}

function ApplicationForm({ position }: { position: string }) {
  const [values, setValues] = useState<Application>({ ...EMPTY, position });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [status, setStatus] = useState<"idle" | "invalid" | "sending" | "sent" | "error">("idle");
  const busy = useRef(false);

  const set = (k: keyof Application) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy.current) return;
    const errs = validateApplication(values, file);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus("invalid");
      document.getElementById(`a-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    busy.current = true;
    setStatus("sending");
    try {
      const path = resumePath(file!.name, Date.now(), Math.random().toString(36).slice(2, 10));
      const up = await supabase.storage.from(RESUME_BUCKET).upload(path, file!, { contentType: file!.type || undefined, upsert: false });
      if (up.error) throw up.error;
      const trim = (s: string) => s.trim();
      const { error } = await supabase.from("applications").insert({
        full_name: trim(values.full_name), email: trim(values.email), phone: trim(values.phone),
        location: trim(values.location), position: values.position, experience: trim(values.experience),
        skills: trim(values.skills), english_speaking_level: values.english_speaking_level,
        availability: trim(values.availability), linkedin: trim(values.linkedin),
        portfolio: trim(values.portfolio) || null, expected_salary: `USD ${trim(values.expected_salary)} per year`,
        voice_note_url: trim(values.voice_note_url), resume_path: path, privacy_consent: true,
      });
      if (error) throw error;
      setStatus("sent");
      document.querySelector<HTMLElement>(".fx-careers-dialog")?.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    } finally {
      busy.current = false;
    }
  };

  if (status === "sent") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }} className="card-fx p-8 text-center md:p-14" role="status">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 16 }} className="mx-auto grid size-20 place-items-center rounded-full bg-whatsapp/15 text-whatsapp">
          <CheckCircle2 className="size-11" />
        </motion.span>
        <h2 className="mt-6 text-2xl font-extrabold md:text-3xl">Application Received Successfully!</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Thank you for applying to Fixly 247. We've received your application and will contact you if your experience matches our hiring requirements.</p>
      </motion.div>
    );
  }

  const input = (k: keyof Application, label: string, props: Record<string, unknown> = {}, required = true) => (
    <Field id={k} label={label} required={required} error={errors[k]}>
      <input id={`a-${k}`} className="field" value={values[k] as string} onChange={set(k)} aria-invalid={!!errors[k]} {...props} />
    </Field>
  );
  const select = (k: keyof Application, label: string, options: readonly string[]) => (
    <Field id={k} label={label} required error={errors[k]}>
      <select id={`a-${k}`} className="field" value={values[k] as string} onChange={set(k)} aria-invalid={!!errors[k]}>
        <option value="">Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </Field>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="card-fx p-7 md:p-10">
      <h2 className="text-2xl font-extrabold md:text-3xl">Join Our Team</h2>
      <p className="mt-2 text-sm text-muted-foreground">Tell us about yourself, your experience, and why you'd like to work with Fixly 247.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {input("full_name", "Full Name", { autoComplete: "name" })}
        {input("email", "Email Address", { type: "email", autoComplete: "email" })}
        {input("phone", "Phone / WhatsApp Number", { type: "tel", autoComplete: "tel" })}
        {input("location", "Current City and Country", { placeholder: "e.g. Lahore, Pakistan" })}
        <Field id="position" label="Position Applied For" required error={errors.position}>
          <input id="a-position" className="field" value={values.position} readOnly aria-readonly="true" />
        </Field>
        {select("english_speaking_level", "English Speaking Level", ENGLISH_LEVELS)}
        {select("availability", "Availability / Joining Date", AVAILABILITY)}
        {input("expected_salary", "Expected Annual Salary (USD)", { inputMode: "numeric", placeholder: "e.g. 24,000" })}
        {input("linkedin", "LinkedIn Profile URL", { type: "url", placeholder: "https://linkedin.com/in/…" })}
        {input("portfolio", "Portfolio / Website URL", { type: "url", placeholder: "https://…" }, false)}
      </div>

      <div className="mt-5 grid gap-5">
        <Field id="experience" label="Relevant Work Experience" required error={errors.experience}>
          <textarea id="a-experience" rows={4} className="field resize-y" value={values.experience} onChange={set("experience")} aria-invalid={!!errors.experience} />
        </Field>
        <Field id="skills" label="Professional Skills" required error={errors.skills}>
          <textarea id="a-skills" rows={3} className="field resize-y" value={values.skills} onChange={set("skills")} aria-invalid={!!errors.skills} />
        </Field>
        <Field id="resume" label="Resume / CV (PDF, DOC or DOCX, max 10 MB)" required error={errors.resume}>
          <input id="a-resume" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="field file:mr-3 file:rounded-md file:border-0 file:bg-accent file:px-3 file:py-1 file:font-semibold file:text-accent-foreground" aria-invalid={!!errors.resume}
            onChange={(e) => { const f = e.target.files?.[0] ?? null; setFile(f); setErrors((er) => ({ ...er, resume: f ? resumeError(f) : undefined })); }} />
        </Field>

        <div className="rounded-2xl border border-border bg-muted/40 p-5 md:p-6">
          <p className="flex items-center gap-2 font-bold"><Mic className="size-5 text-primary" /> Voice introduction</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Record a voice introduction of at least 2 minutes on{" "}
            <a href="https://vocaroo.com/" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline">vocaroo.com</a>, then paste the shareable link below. Please cover:
          </p>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
            <li>Introduce yourself.</li>
            <li>Explain your previous work experience.</li>
            <li>Describe your communication skills.</li>
            <li>Explain why you are suitable for the selected position.</li>
            <li>Describe how you would handle a difficult customer or prospect.</li>
          </ol>
          <div className="mt-4">
            {input("voice_note_url", "Vocaroo Voice Recording Link", { type: "url", placeholder: "https://voca.ro/…" })}
          </div>
        </div>

        <div>
          <label className="flex items-start gap-3 text-sm">
            <input id="a-privacy_consent" type="checkbox" className="mt-1 size-4 accent-[var(--primary)]" checked={values.privacy_consent}
              onChange={(e) => { setValues((v) => ({ ...v, privacy_consent: e.target.checked })); setErrors((er) => ({ ...er, privacy_consent: undefined })); }} />
            <span>I agree that Fixly 247 may store and use the information and documents I submit to review my application. <span className="text-destructive">*</span></span>
          </label>
          {errors.privacy_consent && <p className="field-error">{errors.privacy_consent}</p>}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="quote-action" disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? "Submitting…" : "Submit Application"}
        </button>
        <p className="text-xs text-muted-foreground"><span className="text-destructive">*</span> Required fields</p>
      </div>

      <div aria-live="polite" className="mt-5">
        {status === "invalid" && <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm font-semibold text-destructive">Please correct the highlighted fields above.</p>}
        {status === "error" && <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm font-semibold text-destructive">Sorry, your application couldn't be submitted. Please check your connection and try again — your details are still filled in.</p>}
      </div>
    </form>
  );
}

function Field({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string | undefined; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`a-${id}`} className="field-label">{label} {required && <span className="text-destructive">*</span>}</label>
      {children}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
