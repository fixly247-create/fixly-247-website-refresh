import{createFileRoute,Link}from"@tanstack/react-router";
export const Route=createFileRoute("/why-choose-us")({head:()=>({links: [{ rel: "canonical", href: "https://fixly247.site/why-choose-us" }],
    meta: [
      { title: "Why Choose Fixly 247 | Your Outsourcing Partner" },
      { name: "description", content: "Discover flexible outsourcing solutions, personalized customer support, and professional remote services designed around your business needs." },
      { property: "og:title", content: "Why Choose Fixly 247 | Your Outsourcing Partner" },
      { property: "og:description", content: "Discover flexible outsourcing solutions, personalized customer support, and professional remote services designed around your business needs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ]}),component:Why});
import { REASONS } from "@/lib/site";
const benefits=[
["More time for your business.","Spend less time answering routine inquiries, managing inboxes, and coordinating follow-ups. Give your team more time to focus on strategy, sales, and growth."],
["Fewer hiring complexities.","Expand your customer support capabilities without managing every aspect of recruitment, onboarding, training, and daily supervision internally."],
["A consistent customer experience.","Give customers a familiar, professional experience across phone, live chat, and email, wherever they choose to reach you."]
];
const features=REASONS.map(({title, description})=>[title,description]);
function Why(){return <><section className="r-pagehero fx-why-hero"><div className="r-wrap"><span className="r-eyebrow">Why Fixly 247</span><div className="fx-why-hero__intro"><h1 className="r-title">Your reputation is in every conversation.</h1><p className="r-text">Choosing an outsourcing partner means trusting someone else to represent your business. We take that responsibility seriously, bringing care, consistency, and accountability to every customer interaction.</p></div></div></section><section className="r-section r-section--white"><div className="r-wrap r-benefits">{benefits.map(b=><article data-scroll-reveal key={b[0]}><h3>{b[0]}</h3><p>{b[1]}</p></article>)}</div></section><section className="r-section"><div className="r-wrap fx-working-layout"><div data-scroll-reveal className="fx-working-layout__intro"><span className="r-eyebrow">Working with us</span><h2 className="r-title" style={{margin:"14px 0 0"}}>What sets us apart.</h2></div><div className="r-service-grid fx-working-layout__list">{features.map((f,i)=><article data-scroll-reveal className="r-service" key={f[0]}><span className="r-service__index">0{i+1}</span><h3>{f[0]}</h3><p>{f[1]}</p></article>)}</div></div></section><section className="r-section r-section--dark"><div data-scroll-reveal className="r-wrap"><span className="r-eyebrow">Our commitment</span><h2 className="r-title" style={{marginTop:18}}>We treat your customers like our own.</h2><p className="r-text" style={{marginTop:24}}>Every customer deserves to feel heard, understood, and valued. Our commitment is to represent your business with professionalism, handle customer concerns responsibly, and follow through on the work entrusted to us.</p><div className="r-actions"><Link className="quote-action quote-action--light" to="/contact">Work With Us</Link></div></div></section></>}
