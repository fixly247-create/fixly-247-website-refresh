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
   <section className="sv-hero" aria-labelledby="sv-hero-title">

     <div className="sv-scene" role="img" aria-label="Warm remote office at sunset, with wide open golden plains outside panoramic windows, a wooden desk, keyboard, mouse, and a computer displaying a sample customer support conversation">
       <div className="sv-scene__landscape" aria-hidden="true"/>
       <div className="sv-scene__sunlight" aria-hidden="true"/>
       <div className="sv-scene__window" aria-hidden="true"><span/><span/></div>
       <div className="sv-scene__table" aria-hidden="true">
         <div className="sv-scene__keyboard"/>
         <div className="sv-scene__mouse"/>
       </div>
       <div className="sv-scene__monitor">
         <div className="sv-scene__bezel">
           <div className="sv-scene__display" aria-hidden="true">
             <div className="sv-scene__appbar">
               <span className="sv-scene__app-icon"><MessageCircle size={13}/></span>
               <span>Fixly 247 <small>Support Desk</small></span>
               <span className="sv-scene__online"><i/>Online</span>
             </div>
             <div className="sv-scene__appbody">
               <div className="sv-scene__ticket"><span>ORDER INQUIRY</span><strong>Order #1048</strong></div>
               <div className="sv-scene__messages">
                 <div className="sv-scene__message sv-scene__message--customer"><small>Customer</small>Hi! My order hasn't arrived. Could you help me?</div>
                 <div className="sv-scene__typing"><span>Support is typing</span><i/><i/><i/></div>
                 <div className="sv-scene__message sv-scene__message--agent"><small>Fixly 247 support</small>Of course! Let me check your order for you.</div>
                 <div className="sv-scene__status"><CheckCircle2 size={14}/> Order in transit · Expected tomorrow</div>
                 <div className="sv-scene__message sv-scene__message--happy"><small>Customer</small>That's great! Thanks so much! 😊</div>
                 <div className="sv-scene__message sv-scene__message--final"><small>Fixly 247 support</small>Happy to help. We're here when you need us!</div>
               </div>
             </div>
             <div className="sv-scene__appfoot"><span>Sample conversation</span><span>Human-led. AI-assisted.</span></div>
           </div>
         </div>
         <div className="sv-scene__stand" aria-hidden="true"/>
         <div className="sv-scene__base" aria-hidden="true"/>
       </div>
     </div>
     <div className="sv-hero__shade"/>
     <div className="sv-hero__inner">
       
       <div className="sv-hero__bottom">
         <div className="sv-hero__message">
           <div className="sv-hero__top"><span className="sv-label sv-label--light"><span className="sv-label__dot"/>Customer Support &amp; Business Outsourcing</span></div>
           <h1 id="sv-hero-title">Your customers deserve<br/>exceptional support.</h1>
           <p>From answering calls and managing customer inquiries to generating new sales opportunities, Fixly 247 helps you deliver better customer experiences while giving you more time to grow your business.</p>
           <div className="sv-hero__buttons"><Action to="/contact">Get a Custom Quote</Action><Action to="/services" quiet>Explore Our Services</Action></div>
         </div>
         <div className="sv-hero__aside"><span>Fixly</span><span>Your brand. Your standards. Our commitment.</span></div>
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