import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, ArrowDownRight, Plus, MessageCircle, CheckCircle2 } from "lucide-react";
import { CLIENTS } from "@/lib/site";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Customer Support Outsourcing | Fixly 247" },
      { name: "description", content: "Human-led support, powered by AI. Fixly 247 helps growing businesses with calls, live chat, email, appointment scheduling and outsourcing." },
      { property: "og:title", content: "Fixly 247 | Your business deserves better support" },
      { property: "og:description", content: "Human-led remote customer support for growing businesses." }
    ],
    links: [{ rel:"canonical", href:"https://fixly247.site/" }]
  }),
  component: Home
});

const services = [
  ["Customer Support Outsourcing", "Customer questions handled by email, live chat, and phone across the channels you choose."],
  ["Call Center & Phone Support", "Answering incoming calls and customer inquiries."],
  ["Live Chat Support", "Answering product, service, and general questions."],
  ["Email Support", "Reading, sorting, and replying to customer emails."],
  ["Appointment Scheduling", "Arranging appointments and confirming the relevant details."],
  ["Outsourcing", "Handling customer inquiries and follow-ups on your behalf."],
  ["E-commerce Support", "Answering order-status, delivery, and product questions."]
];
const benefits = [
  ["You get time back.", "Replying to customers, returning calls and chasing follow-ups adds up. Handing it over frees your hours for sales, operations and planning."],
  ["You add support without hiring a team.", "Recruiting, training and managing support staff is a project in itself. Outsourcing lets you scale up or down as your needs change."],
  ["Customers hear from you consistently.", "We agree your tone and key information at the start, so customers get clear, courteous answers whoever handles the conversation."],
  ["Clear responsibilities.", "We agree what we handle, what needs your approval, and how to pass an issue back to your team."]
];
const steps = [
  ["Contact Fixly 247", "Tell us where you need support, by phone, message, email, or the contact form."],
  ["Discuss your business requirements", "We ask how your customers contact you, what you want handled and what you would rather keep in-house."],
  ["Identify the right support services", "Based on the conversation, we recommend the services that fit, from a single channel to a combination."],
  ["Agree the scope and pricing", "We set out the services, responsibilities, and pricing so you know what is included."],
  ["Discuss onboarding and get started", "We learn your processes, agree how to handle questions and exceptions, and get started."]
];
function Heading({tag,eyebrow,title,desc}:{tag?:"h1"|"h2";eyebrow:string;title:string;desc?:string}) {
 const Head = tag || "h2";
 return <div className="sv-heading"><div className="sv-label"><span className="sv-label__dot"/> {eyebrow}</div><Head className="sv-heading__title">{title}</Head>{desc&&<p className="sv-heading__desc">{desc}</p>}</div>;
}
function Action({to,children,quiet=false}:{to:"/contact"|"/services"|"/about"|"/why-choose-us";children:React.ReactNode;quiet?:boolean}){
 return <Link className={"sv-action"+(quiet?" sv-action--quiet":"")} to={to}><span>{children}</span><span className="sv-action__bubble"><Plus size={18} strokeWidth={1.7}/></span></Link>
}
function Home(){
 const [active,setActive]=useState(0);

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
           <div className="sv-hero__top"><span className="sv-label sv-label--light"><span className="sv-label__dot"/>Human-led support, powered by AI.</span></div>
           <h1 id="sv-hero-title">Your business deserves<br/>better support.</h1>
           <p>Your customers want an answer, an update, or someone who will see things through. Our team handles your calls, chats, and emails, with AI helping behind the scenes.</p>
           <div className="sv-hero__buttons"><Action to="/contact">Discuss Your Requirements</Action><Action to="/services" quiet>Explore Our Services</Action></div>
         </div>
         <div className="sv-hero__aside"><span>People lead the conversation.</span><span>Technology helps with the routine work.</span><ArrowDownRight size={34} strokeWidth={1.4}/></div>
       </div>
     </div>
   </section>
   <section className="sv-clients sv-section" aria-labelledby="sv-clients-title">
     <div className="sv-container"><div className="sv-heading-row"><span className="sv-label"><span className="sv-label__dot"/> Working together</span><h2 id="sv-clients-title">Our Clients</h2></div></div>
     <div className="sv-logo-rail"><div className="sv-logo-rail__track">{[0,1].map(run=><div key={run} className="sv-logo-rail__set" aria-hidden={run===1}>{CLIENTS.map(c=><img src={c.src} alt={run===0?c.name:""} key={c.name} loading="lazy" decoding="async"/>)}</div>)}</div></div>
   </section>
   <section className="sv-section sv-about sv-container">
     <div className="sv-about__photo"><img src="/assets/customer-service-illustration-BiAXex94.jpg" alt="Illustration of customer service and communication" loading="lazy" decoding="async"/><span className="sv-photo-caption">An extension of your business, not a separate voice.</span></div>
     <div className="sv-about__text">
       <Heading eyebrow="Meet Fixly 247" title="Your support team, working your way"/>
       <p>We answer customer questions, keep track of follow-ups, and help manage appointments. We learn how your business works so our replies sound like you.</p>
       <p>AI and automation help with repetitive work. Our people stay responsible for the response, the details, and knowing when to bring an issue back to you.</p>
       <div className="sv-space"><Action to="/about">More About Us</Action></div>
     </div>
   </section>
   <section className="sv-section sv-offers" id="services">
     <div className="sv-container">
       <div className="sv-offers__top"><Heading eyebrow="What We Offer" title="The everyday support your business needs" desc="A customer needs an update. An appointment needs moving. A return needs a clear next step. We take care of those conversations on your behalf, following your processes and your tone."/><p>Choose the help you need, from one support channel to a broader part of your day-to-day workload. Real people lead the work, with AI and automation helping where they fit.</p></div>
       <div className="sv-service-grid">
         {services.slice(0,3).map((s,i)=><Link to="/services" key={s[0]} className="sv-service-card">
           <div aria-hidden="true" className={"sv-service-card__image sv-service-card__image--"+(i+1)}/>
           <div className="sv-service-card__body">
             <span className="sv-service-card__number">[ 0{i+1} ]</span>
             <h3>{s[0]}</h3><p>{s[1]}</p>
             <span className="sv-service-card__icon"><Plus size={18} strokeWidth={1.7}/></span>
           </div>
         </Link>)}
       </div>
       <div className="sv-more-services">{services.slice(3).map((s,i)=><Link to="/services" key={s[0]} className="sv-more-services__row" data-active={active===i+3} onMouseEnter={()=>setActive(i+3)} onFocus={()=>setActive(i+3)}>
         <span>{String(i+4).padStart(2,"0")}</span><h3>{s[0]}</h3><p>{s[1]}</p><span className="sv-more-services__icon"><Plus size={19}/></span>
       </Link>)}</div>
       <div className="sv-space"><Action to="/services">Explore All Services</Action></div>
     </div>
   </section>
   <section className="sv-section sv-why">
     <div className="sv-container">
       <div className="sv-why__intro"><Heading eyebrow="Why Fixly 247" title="People lead. AI helps." desc="Choosing a support team means trusting people with your customers. Our team leads the conversations, while AI and automation help with routine work. Here is how that fits into your business."/><Action to="/why-choose-us">Why Choose Us</Action></div>
       <div className="sv-why__features">{benefits.map((b,i)=><article key={b[0]} className="sv-why__feature"><span>{String(i+1).padStart(2,"0")} / OUR APPROACH</span><h3>{b[0]}</h3><p>{b[1]}</p></article>)}</div>
     </div>
   </section>
   <section className="sv-section sv-process" id="how-it-works">
     <div className="sv-container">
       <div className="sv-process__intro"><Heading eyebrow="How It Works" title="A few conversations. A clear plan." desc="Together we decide which routine tasks can be automated and which conversations need a person. Then we agree on the handoff and prepare your support team."/></div>
       <div className="sv-process__steps">{steps.map((s,i)=><div className="sv-process__step" key={s[0]}><span className="sv-process__count">{String(i+1).padStart(2,"0")}</span><div><h3>{s[0]}</h3><p>{s[1]}</p></div><ArrowRight size={19} strokeWidth={1.5}/></div>)}</div>
     </div>
   </section>
   <section className="sv-section sv-faq">
     <div className="sv-container sv-faq__grid">
       <div className="sv-faq__intro"><Heading eyebrow="Frequently Asked Questions" title="Questions about working together." desc="Tell us what your business needs, and we can discuss the right way to support your customers."/><Action to="/contact">Contact Our Team</Action></div>
       <div className="sv-faq__list">
         {[
           ["Which customer support channels do you cover?","We can help with phone calls, live chat and email support, depending on the channels and tasks you choose."],
           ["Can you work with our existing processes?","Yes. We learn your products, tone of voice, processes and preferred handoffs before the team starts handling customer conversations."],
           ["How is the support scope agreed?","We discuss your requirements, identify the right services, and agree the responsibilities and pricing before onboarding."],
           ["How do we get started?","Get in touch through the contact page, phone, or WhatsApp. We will discuss the support you need and the next steps."]
         ].map((item,i)=><details key={item[0]} className="sv-faq__item">
           <summary><span>{item[0]}</span><span className="sv-faq__plus" aria-hidden="true"><Plus size={19}/></span></summary><p>{item[1]}</p>
         </details>)}
       </div>
     </div>
   </section>
   <section className="sv-finale"><div className="sv-container sv-finale__inner"><span className="sv-label sv-label--light"><span className="sv-label__dot"/> Let's work together</span><h2>Tell us where you need a hand.</h2><p>Tell us what your team is handling and where you could use some help. We can work out the right support together.</p><Action to="/contact">Contact Us</Action></div></section>
 </>;
}