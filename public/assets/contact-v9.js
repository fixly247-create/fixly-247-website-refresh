import { regions } from "./calling-regions.js";
import{S as e,Y as t,q as n,t as r}from"./FxButton-wTRx8lQl-r3.js";import{t as i}from"./send-CpPeDCbH-r3.js";import{i as a,l as o,n as s,s as c,t as l,u}from"./index-Bh4TB2wW-r3.js";import{t as d}from"./Reveal-Ry-p7UGU-r3.js";import{t as f}from"./PageHero-D4asr1on-r3.js";var p=t(n()),m=`New Business Inquiry — Fixly 247`,h=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function g(e){let t={};return e.fullName.trim()||(t.fullName=`Please enter your full name.`),e.email.trim()?h.test(e.email.trim())||(t.email=`Please enter a valid email address.`):t.email=`Please enter your business email.`,e.phone.trim()&&!/^[+\d][\d\s()-]{5,}$/.test(e.phone.trim())&&(t.phone=`Please enter a valid phone number.`),e.services.length===0&&(t.services=`Please choose at least one service.`),e.message.trim()||(t.message=`Please tell us a little about what you need.`),t}var _=`https://formspree.io/f/meaggjqw`;function v(e){return{name:e.fullName.trim(),email:e.email.trim(),_replyto:e.email.trim(),phone:e.phone.trim(),company:e.company.trim(),services:e.services.join(`, `),message:e.message.trim(),_subject:m}}var y=e(),b={fullName:``,email:``,phone:``,company:``,services:[],message:``},x=[`Customer Support Outsourcing`,`Call Center & Phone Support`,`Live Chat Support`,`Email Support`,`Appointment Scheduling`,`Outsourcing`,`E-commerce Support`,`Not sure yet`];var serviceChoices=[`customer-support`,`phone-support`,`live-chat`,`email-support`,`appointment-scheduling`,`outsourcing`,`ecommerce`,`not-sure`];function initialEnquiry(){let e={...b,services:[]};if(typeof window===`undefined`)return e;let t=serviceChoices.indexOf(new URLSearchParams(window.location.search).get(`service`));return t>=0&&(e.services=[x[t]]),e}function S(){return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(f,{eyebrow:`Contact us`,title:(0,y.jsxs)(y.Fragment,{children:[`Let’s Talk About `,(0,y.jsx)(`span`,{className:`display-accent`,children:`Your Support Needs`})]}),children:(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("span",{className:"contact-bubbles","aria-hidden":true,children:[(0,y.jsx)("i",{}),(0,y.jsx)("i",{})]}),(0,y.jsx)(`p`,{children:`Tell us which customer conversations or tasks you need help with. We will discuss the scope, how our team and AI-assisted workflows fit in, and the pricing.`})]})}),(0,y.jsx)(`section`,{className:`section`,children:(0,y.jsxs)(`div`,{className:`container-site contact-layout`,children:[y.jsxs("div",{className:"contact-message",children:[y.jsx("h2",{children:"Your business deserves better support."}),y.jsx("p",{children:"When your customers call, write or need a follow-up, our team picks up the conversation where it left off. Tell us where you need a hand."})]}),(0,y.jsx)(d,{delay:.1,children:(0,y.jsx)(C,{})}),(0,y.jsx)(d,{children:(0,y.jsxs)(`aside`,{className:"contact-directory","aria-labelledby":"contact-directory-title",children:[
  (0,y.jsx)("h2",{id:"contact-directory-title",children:"Reach out to us"}),
  (0,y.jsx)("div",{className:"contact-directory-list",children:[
    {label:"Phone",value:a.phoneDisplay,href:a.phoneHref,Icon:o},
    {label:"WhatsApp",value:a.whatsappDisplay,href:c.whatsapp,Icon:s},
    {label:"Email",value:a.email,href:a.emailHref,Icon:u}
  ].map(({label,value,href,Icon})=>(0,y.jsxs)("a",{href,"aria-label":label+": "+value,className:"contact-pill",
    ...(label==="WhatsApp"?{target:"_blank",rel:"noopener noreferrer"}:{}),
    children:[(0,y.jsx)("span",{children:(0,y.jsx)(Icon,{className:"size-5"})}),
      (0,y.jsx)("strong",{children:value})]},label))}),
  (0,y.jsxs)("div",{className:"contact-directory-social",children:[
    (0,y.jsx)("p",{children:"Follow & message us"}),(0,y.jsx)(l,{})]})]})})]})})]})}function CallingCodePicker({ value, onChange }) {
  const [open, setOpen] = p.useState(false);
  const trigger = p.useRef(null);
  const selected = regions.find(region => region.id === value);
  function flag(region) {
    return y.jsx("img", { src: "https://flagcdn.com/w40/" + region.id.toLowerCase() + ".png",
      alt: "", width: 22, height: 16, loading: "lazy", style: {objectFit:"contain", flexShrink:0} });
  }
  function choose(region) {
    onChange(region.id);
    setOpen(false);
    trigger.current?.focus();
  }
  return y.jsxs("div", {className:"dial-picker", onBlur:event=>{
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }, onKeyDown:event=>{
    if (event.key === "Escape" && open) {
      event.preventDefault(); setOpen(false); trigger.current.focus(); return;
    }
    if (!["ArrowDown","ArrowUp","Home","End"].includes(event.key)) return;
    event.preventDefault();
    if (!open) { setOpen(true); return; }
    const options = Array.from(event.currentTarget.querySelectorAll('[role="option"]'));
    const i = options.indexOf(event.target);
    const next = event.key === "Home" ? 0 : event.key === "End" ? options.length-1 :
      Math.max(0,Math.min(options.length-1,i+(event.key === "ArrowDown" ? 1 : -1)));
    options[next]?.focus();
  },children:[
    y.jsxs("button",{type:"button",ref:trigger,className:"field dial-trigger","aria-haspopup":"listbox",
      "aria-label":"Country calling code, "+selected.name+" "+selected.code,"aria-expanded":open,
      onClick:()=>setOpen(!open),children:[flag(selected),selected.code,y.jsx("span",{"aria-hidden":true,children:"⌄"})]}),
    open && y.jsx("div",{className:"dial-options",role:"listbox","aria-label":"Country calling codes",
      ref:node=>{ if (node && !node.contains(document.activeElement)) node.querySelector('[aria-selected="true"]')?.focus({preventScroll:true}); },
      children:regions.map(region=>y.jsxs("button",{type:"button",role:"option",tabIndex:-1,
        "aria-selected":region.id===value,"aria-label":region.name+" "+region.code,
        onClick:()=>choose(region),children:[flag(region),region.code]},region.id))})
  ]});
}
function C(){const [regionId, setRegion] = (0,p.useState)("US");
let[e,t]=(0,p.useState)(initialEnquiry),[n,o]=(0,p.useState)({}),[s,c]=(0,p.useState)(`idle`),l=e=>r=>{t(t=>({...t,[e]:r.target.value})),n[e]&&o(t=>({...t,[e]:void 0}))},u=e=>{t(t=>({...t,services:t.services.includes(e)?t.services.filter(t=>t!==e):[...t.services,e]})),n.services&&o(e=>({...e,services:void 0}))};return(0,y.jsxs)(`form`,{noValidate:!0,onSubmit:async n=>{if(n.preventDefault(),s===`sending`)return;const region = regions.find(option => option.id === regionId);
const national = e.phone.trim();
const inquiry = {...e, phone: national && region ? region.code + " " + national : national};
let r=g(e);
if (national && !region) r.phone="Select the country for this phone number.";
if (national && region && !/^[0-9 ()-]+$/.test(national)) r.phone="Enter the local number after the selected country code.";
if(o(r),Object.keys(r).length>0){c(`invalid`);let e=Object.keys(r)[0];document.getElementById(`f-${e}`)?.focus();return}c(`sending`);try{let n=await fetch("/api/inquiry",{method:`POST`,headers:{Accept:`application/json`,"Content-Type":`application/json`},body:JSON.stringify(inquiry)});const result=await n.json();if(!n.ok||!result.ok)throw Error(String(n.status));t(b),setRegion("US"),c(result.confirmation && result.confirmation!=="queued"?"received":"sent")}catch{c(`error`)}},action:_,method:`POST`,className:`card-fx p-7 md:p-10`,children:[(0,y.jsx)(`h2`,{className:`text-2xl font-extrabold md:text-3xl`,children:`Discuss your requirements`}),(0,y.jsxs)(`div`,{className:`mt-8 grid gap-5 sm:grid-cols-2`,children:[(0,y.jsx)(w,{id:`fullName`,label:`Full Name`,required:!0,error:n.fullName,children:(0,y.jsx)(`input`,{id:`f-fullName`,name:`name`,className:`field`,autoComplete:`name`,value:e.fullName,onChange:l(`fullName`),"aria-invalid":!!n.fullName,placeholder:`Your full name`})}),(0,y.jsx)(w,{id:`email`,label:`Email`,required:!0,error:n.email,children:(0,y.jsx)(`input`,{id:`f-email`,name:`email`,type:`email`,className:`field`,autoComplete:`email`,value:e.email,onChange:l(`email`),"aria-invalid":!!n.email,placeholder:`you@company.com`})}),(0,y.jsx)(w,{id:`phone`,label:`Phone Number`,error:n.phone,children:(0,y.jsxs)("div",{className:"phone-entry",children:[
 (0,y.jsx)(CallingCodePicker,{value:regionId,onChange:setRegion}),
 (0,y.jsx)(`input`,{id:`f-phone`,name:`phone`,type:`tel`,className:`field`,autoComplete:`tel-national`,value:e.phone,onChange:l(`phone`),"aria-invalid":!!n.phone,placeholder:`Local number`})]})}),(0,y.jsx)(w,{id:`company`,label:`Company Name`,children:(0,y.jsx)(`input`,{id:`f-company`,name:`company`,className:`field`,autoComplete:`organization`,value:e.company,onChange:l(`company`),placeholder:`Your company`})})]}),(0,y.jsxs)(`fieldset`,{className:`mt-6`,"aria-invalid":!!n.services,children:[(0,y.jsxs)(`legend`,{className:`field-label`,children:[`Services Required `,(0,y.jsx)(`span`,{className:`text-destructive`,children:`*`})]}),(0,y.jsx)(`div`,{className:`mt-1 flex flex-wrap gap-2`,id:`f-services`,tabIndex:-1,children:x.map(t=>(0,y.jsxs)(`label`,{className:`choice-chip`,children:[(0,y.jsx)(`input`,{type:`checkbox`,className:`sr-only`,name:`services`,value:t,checked:e.services.includes(t),onChange:()=>u(t)}),t]},t))}),n.services&&(0,y.jsx)(`p`,{className:`field-error`,children:n.services})]}),(0,y.jsx)(`div`,{className:`mt-6`,children:(0,y.jsx)(w,{id:`message`,label:`Message`,required:!0,error:n.message,children:(0,y.jsx)(`textarea`,{id:`f-message`,name:`message`,rows:5,className:`field resize-y`,value:e.message,onChange:l(`message`),"aria-invalid":!!n.message,placeholder:`Tell us about your business and where you need support.`})})}),(0,y.jsxs)(`div`,{className:`mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between`,children:[(0,y.jsx)(r,{type:`submit`,variant:`teal`,icon:(0,y.jsx)(i,{}),disabled:s===`sending`,children:s===`sending`?`Sending…`:`Send Inquiry`}),(0,y.jsxs)(`p`,{className:`text-xs text-muted-foreground`,children:[(0,y.jsx)(`span`,{className:`text-destructive`,children:`*`}),` Required fields`]})]}),(0,y.jsxs)(`div`,{"aria-live":`polite`,className:`mt-5`,children:[s===`invalid`&&(0,y.jsx)(`p`,{className:`rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm font-semibold text-destructive`,children:`Please fill in the required fields highlighted above.`}),(s===`sent`||s==="received")&&(0,y.jsx)(`p`,{className:`rounded-xl border border-primary/30 bg-accent p-4 text-sm text-accent-foreground`,children:s==="received"?"Your inquiry was received. We could not send the automatic confirmation email. Our team will follow up.":`Thank you for getting in touch. We will review your inquiry and reply to discuss your requirements.`}),s===`error`&&(0,y.jsxs)(`p`,{className:`rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm font-semibold text-destructive`,children:[`Sorry, your inquiry couldn't be sent. Please try again, or email us at`,` `,(0,y.jsx)(`a`,{className:`underline`,href:a.emailHref,children:a.email}),`.`]})]})]})}function w({id:e,label:t,required:n,error:r,children:i}){return(0,y.jsxs)(`div`,{children:[(0,y.jsxs)(`label`,{htmlFor:`f-${e}`,className:`field-label`,children:[t,` `,n&&(0,y.jsx)(`span`,{className:`text-destructive`,children:`*`})]}),i,r&&(0,y.jsx)(`p`,{className:`field-error`,children:r})]})}export{S as component};