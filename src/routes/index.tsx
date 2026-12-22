import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, MessageCircle, CheckCircle2 } from "lucide-react";
import { CLIENTS, SERVICES, STEPS } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Customer Support Outsourcing Services | Fixly 247" },
      { name: "description", content: "Outsource customer support, call handling, live chat, email management, and sales operations with Fixly 247. Request a customized quote today." },
      { property: "og:title", content: "Customer Support Outsourcing Services | Fixly 247" },
      { property: "og:description", content: "Outsource customer support, call handling, live chat, email management, and sales operations with Fixly 247. Request a customized quote today." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel:"canonical", href:"https://fixly247.site/" }]
  }),
  component: Home
});

const steps = STEPS.map(({ title, description }) => [title, description]);
function Heading({tag,eyebrow,title,desc}:{tag?:"h1"|"h2";eyebrow:string;title:string;desc?:string}) {
 const Head = tag || "h2";
 return <div className="sv-heading"><div className="sv-label"><span className="sv-label__dot"/> {eyebrow}</div><Head className="sv-heading__title">{title}</Head>{desc&&<p className="sv-heading__desc">{desc}</p>}</div>;
}
function Action({to,children,quiet=false}:{to:"/contact"|"/services"|"/about"|"/why-choose-us";children:React.ReactNode;quiet?:boolean}){
 return <Link className={quiet ? "quote-action" : "quote-action quote-action--light"} to={to}>{children}</Link>
}
function Home(){

 return <>
   <section className="sv-hero" aria-labelledby="sv-hero-title"><style>{"\n#main .sv-hero {background:radial-gradient(ellipse at 84% 40%,#527e70 0%,#29483e 35%,#171c19 75%);}\n#main .sv-hero__shade {background:linear-gradient(90deg,rgba(10,18,15,.32),transparent);}\n#main .sv-hero__inner {justify-content:center;}\n#main .sv-hero__bottom {display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,32%);align-items:center;gap:clamp(16px,3vw,48px);}\n#main .sv-hero__message {width:100%;min-width:0;container-type:inline-size;}\n#main .sv-hero h1 {font-size:clamp(24px,9.1cqi,76px);text-wrap:initial;letter-spacing:-.055em;}\n#main .sv-hero h1 > span {display:block;white-space:nowrap;}\n#main .fx-chat-phone {width:min(100%,290px);justify-self:center;padding:9px;border-radius:36px;background:#151e1a;border:1px solid #829b90;box-shadow:0 28px 65px #101b1699;box-sizing:border-box;}\n#main .fx-chat-screen {position:relative;min-height:470px;border-radius:28px;background:#f7f6f2;color:#243b32;padding:24px 13px 16px;display:flex;flex-direction:column;gap:12px;overflow:hidden;font:500 13px/1.4 Manrope,system-ui,sans-serif;}\n#main .fx-chat-notch {position:absolute;top:7px;left:35%;width:30%;height:8px;border-radius:10px;background:#151e1a;}\n#main .fx-chat-header {display:flex;align-items:center;gap:10px;padding:12px 10px;background:#315f52;color:white;border-radius:14px;}\n#main .fx-chat-header strong,#main .fx-chat-header small {display:block;}\n#main .fx-chat-header small {font-size:10px;color:#e0eee8;}\n#main .fx-chat-ticket {font-size:10px;letter-spacing:.06em;color:#52695e;}\n#main .fx-chat-bubble {padding:10px 12px;border-radius:14px;max-width:88%;box-sizing:border-box;}\n#main .fx-chat-customer {align-self:flex-end;background:#dce7df;}\n#main .fx-chat-agent {align-self:flex-start;background:#fff;border:1px solid #e1e7e1;}\n#main .fx-chat-resolved {display:flex;align-items:center;gap:6px;color:#315f52;font-weight:700;}\n#main .fx-chat-footer {margin-top:auto;text-align:center;color:#52695e;font-size:10px;}\n@keyframes fx-chat-reveal {0%,12%{opacity:0;transform:translateY(7px)} 16%,92%{opacity:1;transform:translateY(0)} 100%{opacity:0;transform:translateY(0)}}\n@media(prefers-reduced-motion:no-preference){\n#main .fx-chat-step2,#main .fx-chat-step3,#main .fx-chat-step4,#main .fx-chat-step5 {animation:fx-chat-reveal 14s infinite both;}\n#main .fx-chat-step3 {animation-delay:1.7s}\n#main .fx-chat-step4 {animation-delay:3.4s}\n#main .fx-chat-step5 {animation-delay:5.1s}\n}\n@media(max-width:760px){#main .sv-hero__bottom{grid-template-columns:minmax(0,1fr);gap:28px;}#main .sv-hero__inner{min-height:0;height:auto;padding-block:36px;}#main .sv-hero{height:auto;min-height:0;}#main .sv-hero h1{font-size:clamp(20px,9.1cqi,62px);}#main .fx-chat-phone{width:min(100%,270px);}}\n"}</style>

     <div className="sv-hero__shade"/>
     <div className="sv-hero__inner">
       
       <div className="sv-hero__bottom">
         <div className="sv-hero__message">
           <div className="sv-hero__top"><span className="sv-label sv-label--light"><span className="sv-label__dot"/>Customer Support &amp; Business Outsourcing</span></div>
           <h1 id="sv-hero-title"><span>Your customers</span><span>deserve better support.</span></h1>
           <p>From answering calls and managing customer inquiries to generating new sales opportunities, Fixly 247 helps you deliver better customer experiences while giving you more time to grow your business.</p>
           <div className="sv-hero__buttons"><Action to="/contact">Get a Custom Quote</Action><Action to="/services" quiet>Explore Our Services</Action></div>
         </div>
         <div className="fx-chat-phone" role="img" aria-label="Illustrative Fixly 247 order support chat: a customer asks about delivery, support checks the order and confirms delivery tomorrow.">
           <div className="fx-chat-screen" aria-hidden="true">
             <div className="fx-chat-notch"/>
             <div className="fx-chat-header"><MessageCircle size={22}/><div><strong>Fixly 247</strong><small>Customer support · Online</small></div></div>
             <div className="fx-chat-ticket">ORDER INQUIRY · #1048</div>
             <div className="fx-chat-bubble fx-chat-customer">Hi! Where is my order?</div>
             <div className="fx-chat-bubble fx-chat-agent fx-chat-step2">Of course! Let me check that for you.</div>
             <div className="fx-chat-bubble fx-chat-agent fx-chat-step3">Your order is in transit and expected tomorrow.</div>
             <div className="fx-chat-bubble fx-chat-customer fx-chat-step4">Perfect, thank you!</div>
             <div className="fx-chat-resolved fx-chat-step5"><CheckCircle2 size={16}/> Inquiry resolved</div>
             <div className="fx-chat-footer">Sample conversation</div>
           </div>
         </div>
       </div>
     </div>
   </section>
   <section data-scroll-reveal className="sv-clients sv-section" aria-labelledby="sv-clients-title">
     <div className="sv-container sv-clients__heading">
       <h2 className="sv-clients__title" id="sv-clients-title">Our Clients</h2>
       <p>Partnering with businesses across industries to strengthen customer relationships and support everyday operations.</p>
     </div>
     <div className="sv-logo-rail" aria-label="Our clients">
       <div className="sv-logo-rail__track">
         {Array.from({length:6},(_,run)=><div key={run} className="sv-logo-rail__set" aria-hidden={run>0}>
           {CLIENTS.map(c=><img src={c.src} alt={run===0?c.name:""} key={c.name} loading="eager" decoding="async"/>)}
         </div>)}
       </div>
     </div>
   </section>
   <section className="sv-section sv-about sv-container">
     <div data-scroll-reveal className="sv-about__photo"><img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85" alt="Team members collaborating at a table with laptops and a headset" width={1504} height={1003} loading="lazy" decoding="async"/><span className="sv-photo-caption">Real people. Meaningful connections.</span></div>
     <div data-scroll-reveal className="sv-about__text">
       <Heading eyebrow="Meet Fixly 247" title="An extension of your team."/>
       <p>At Fixly 247, we help businesses manage customer communication, sales outreach, and day-to-day operations through professional remote teams.</p>
       <p>We take the time to understand your business, learn your processes, and represent your brand with the same care and attention you expect from your own team.</p>
       <div className="sv-space"><Action to="/about">More About Us</Action></div>
     </div>
   </section>
   <section className="sv-section sv-offers" id="services">
     <div className="sv-container">
       <div data-scroll-reveal className="sv-offers__simple">
         <Heading eyebrow="What We Offer" title="The support behind your growth." desc="Every customer inquiry, incoming call, and sales opportunity deserves attention. Our outsourcing services help you manage these interactions consistently as your business grows."/>
         <p className="sv-offers__additional">Choose a single service or combine multiple solutions to create a support structure that fits your operations.<br/>{SERVICES.map(service => service.title).join(" • ")}</p>
         <div className="sv-space"><Action to="/services">Explore Our Services</Action></div>
       </div>
     </div>
   </section>
   <section className="sv-section sv-why sv-how-dark" id="how-it-works">
     <div className="sv-container">
       <div data-scroll-reveal className="sv-why__intro">
         <Heading eyebrow="How It Works" title="Getting started is simple." desc="From understanding your requirements to preparing your support team, we make outsourcing a straightforward experience."/>
       </div>
       <div className="sv-why__features">
         {steps.map((step,i)=><article data-scroll-reveal className="sv-why__feature sv-how-dark__step" key={step[0]}>
           <span>{String(i+1).padStart(2,"0")} / HOW IT WORKS</span>
           <h3>{step[0]}</h3>
           <p>{step[1]}</p>
         </article>)}
       </div>
     </div>
   </section>
   <section className="sv-section sv-faq">
     <div className="sv-container sv-faq__grid">
       <div data-scroll-reveal className="sv-faq__intro"><Heading eyebrow="Frequently Asked Questions" title="Your questions, answered." desc="Everything you need to know about working with Fixly 247."/></div>
       <div className="sv-faq__list">
         {[
           ["What does Fixly 247 do?","Fixly 247 provides outsourced customer support, call center services, live chat, email management, e-commerce support, virtual receptionist services, and sales assistance."],
           ["What types of businesses do you work with?","We work with startups, small businesses, e-commerce stores, service providers, and growing companies looking to expand their customer support capabilities."],
           ["Can your representatives work under our brand?","Yes. Our representatives learn your products, policies, communication style, and business processes to deliver an experience consistent with your brand."],
           ["Can I outsource just one service?","Absolutely. You can start with a single service and expand your support coverage as your business requirements evolve."],
           ["Do you provide 24/7 customer support?","Support schedules are arranged according to your business requirements. Contact us to discuss round-the-clock availability, weekends, and specific time zones."],
           ["Can you work with our existing software?","We can adapt to your existing customer support platforms, CRM systems, and communication tools, depending on compatibility and access requirements."],
           ["How much do your services cost?","Pricing depends on the services you select, expected workload, coverage hours, and staffing requirements. We provide a personalized quotation after reviewing your needs."],
           ["How quickly can we get started?","The onboarding timeline depends on your service requirements, training needs, and system setup. We agree on a launch schedule before beginning operations."]
         ].map((item,i)=><details data-scroll-reveal key={item[0]} className="sv-faq__item">
           <summary><span>{item[0]}</span><span className="sv-faq__plus" aria-hidden="true"><Plus size={19}/></span></summary><p>{item[1]}</p>
         </details>)}
       </div>
     </div>
   </section>
   <section className="sv-finale"><div data-scroll-reveal className="sv-container sv-finale__inner"><span className="sv-label sv-label--light"><span className="sv-label__dot"/> Let's work together</span><h2>Give your customers more of your attention.</h2><p>Let us handle the everyday conversations so you can focus on building relationships, exploring opportunities, and growing your business.</p><Action to="/contact">Get a Custom Quote</Action></div></section>
 </>;
}
/* Hero-only phone demo; no external images or animation dependencies. */
