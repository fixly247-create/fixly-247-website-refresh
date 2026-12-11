const clientArtwork = {
  "The Install Guys": {
    "src": "/assets/client-install-clear.webp",
    "width": 472,
    "height": 316
  },
  "EXIT Realty Prime": {
    "src": "/assets/client-exit-clear.webp",
    "width": 600,
    "height": 340
  },
  "CLAN Group of Companies": {
    "src": "/assets/client-clan-clear.webp",
    "width": 1370,
    "height": 520
  },
  "Powerwing": {
    "src": "/assets/client-powerwing-clear.webp",
    "width": 382,
    "height": 324
  },
  "Communica": {
    "src": "/assets/client-communica-clear.webp",
    "width": 335,
    "height": 264
  }
};
import{S as e,Y as t,a as n,g as r,n as i,o as a,q as o}from"./FxButton-wTRx8lQl-r3.js";import{t as s}from"./arrow-up-right-BJ5DByi8-r3.js";import{c,d as l,o as u,r as d}from"./index-Bh4TB2wW-r3.js";import{a as f,i as p,n as m,r as h,t as g}from"./Reveal-Ry-p7UGU-r3.js";import{t as _}from"./SectionHeading-Cpe4nQLW-r3.js";var v=n(`check-check`,[[`path`,{d:`M18 6 7 17l-5-5`,key:`116fxf`}],[`path`,{d:`m22 10-7.5 7.5L13 16`,key:`ke71qq`}]]),y=n(`pause`,[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`kaeet6`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`1wsw3u`}]]),b=n(`play`,[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,key:`10ikf1`}]]),x=t(o(),1),S=e(),C=[{name:`Order inquiry`,messages:[{from:`customer`,text:`Hi! My order hasn't arrived yet. Can you check it for me?`},{from:`agent`,text:`Of course! Could you share your order number, please?`},{from:`customer`,text:`Sure, it's #48213.`},{from:`agent`,text:`Thanks! It's out for delivery and should reach you today. 📦`}]},{name:`Service question`,messages:[{from:`customer`,text:`Do you offer weekend appointments?`},{from:`agent`,text:`Yes, we do! Saturday mornings are available. Shall I book one?`},{from:`customer`,text:`Yes please, 10 am works.`},{from:`agent`,text:`Done ✅ You'll receive a confirmation email shortly.`}]},{name:`Billing help`,messages:[{from:`customer`,text:`I was charged twice this month.`},{from:`agent`,text:`Sorry about that! Let me look into it right away.`},{from:`agent`,text:`I've found the duplicate and requested a refund for you.`},{from:`customer`,text:`That was quick, thank you! 🙌`}]}];function w(){
 const [topic,setTopic]=(0,x.useState)(0),[count,setCount]=(0,x.useState)(1),[typing,setTyping]=(0,x.useState)(false),[playing,setPlaying]=(0,x.useState)(false),[inView,setInView]=(0,x.useState)(true),[tabVisible,setTabVisible]=(0,x.useState)(!document.hidden),wrap=(0,x.useRef)(null);
 const messages=C[topic].messages;
 (0,x.useEffect)(()=>{
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const applyMotion=()=>{setPlaying(!motion.matches);if(motion.matches){setTyping(false);setCount(C[0].messages.length);}};
  const visibility=()=>setTabVisible(!document.hidden);
  applyMotion();motion.addEventListener('change',applyMotion);document.addEventListener('visibilitychange',visibility);
  const observer=new IntersectionObserver(entries=>setInView(entries[0].isIntersecting),{threshold:0.05});
  if(wrap.current)observer.observe(wrap.current);
  return()=>{motion.removeEventListener('change',applyMotion);document.removeEventListener('visibilitychange',visibility);observer.disconnect();};
 },[]);
 (0,x.useEffect)(()=>{
  if(!playing||!inView||!tabVisible)return;
  const timer=count>=messages.length?setTimeout(()=>{setTopic(value=>(value+1)%C.length);setCount(1);setTyping(false);},3200):typing?setTimeout(()=>{setTyping(false);setCount(value=>value+1);},1500):setTimeout(()=>setTyping(true),900);
  return()=>clearTimeout(timer);
 },[playing,inView,tabVisible,count,typing,messages.length]);
 const next=messages[count];
 return(0,S.jsxs)('div',{className:'phone-wrap',ref:wrap,children:[
  (0,S.jsxs)('div',{className:'phone','aria-label':'Example customer support chat',role:'img',children:[
   (0,S.jsx)('div',{className:'phone__notch'}),
   (0,S.jsxs)('div',{className:'phone__screen',children:[
    (0,S.jsxs)('div',{className:'phone__bar',children:[(0,S.jsx)('span',{className:'phone__avatar',children:'F'}),(0,S.jsxs)('div',{className:'min-w-0',children:[(0,S.jsx)('p',{className:'phone__title',children:'Fixly 247 Support'}),(0,S.jsx)('p',{className:'phone__status',children:typing&&playing&&inView?'typing…':'Online'})]}),(0,S.jsx)('span',{className:'phone__topic',children:C[topic].name})]}),
    (0,S.jsxs)('div',{className:'phone__chat',children:[messages.slice(0,count).map((message,index)=>(0,S.jsxs)('div',{className:`bubble bubble--${message.from}`,children:[message.text,message.from==='customer'&&(0,S.jsx)('span',{className:'bubble__meta',children:(0,S.jsx)(v,{className:index<count-1||count===messages.length?'is-read':''})})]},index)),typing&&next&&(0,S.jsxs)('div',{className:`bubble bubble--${next.from} bubble--typing`,'aria-hidden':true,children:[(0,S.jsx)('span',{}),(0,S.jsx)('span',{}),(0,S.jsx)('span',{})]})]},topic),
    (0,S.jsx)('div',{className:'phone__input',children:'Type a message…'})
   ]})
  ]}),
  (0,S.jsx)('span',{className:'phone-notify','aria-hidden':true,children:'New message'},`n-${topic}`),
  (0,S.jsxs)('button',{type:'button',className:'phone-toggle','aria-label':playing?'Pause example chat':'Play example chat','aria-pressed':playing,onClick:()=>setPlaying(value=>!value),children:[playing?(0,S.jsx)(y,{className:'size-3.5'}):(0,S.jsx)(b,{className:'size-3.5'}),playing?'Pause chat':'Play chat']})
 ]});
}
var T=`/assets/customer-service-illustration-BiAXex94.jpg`,E=[.22,1,.36,1];function D(){return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(O,{}),(0,S.jsx)(F,{}),(0,S.jsx)(k,{}),(0,S.jsx)(A,{}),(0,S.jsx)(N,{}),(0,S.jsx)(P,{}),(0,S.jsx)(I,{})]})}
function O(){return(0,S.jsx)(`section`,{className:`home-hero bg-hero on-dark hero-offset`,"data-header-tone":`dark`,children:(0,S.jsxs)(`div`,{className:`container-site grid gap-14 pb-20 pt-14 md:pb-28 md:pt-20 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:pb-32`,children:[(0,S.jsxs)(`div`,{className:"hero-copy",children:[(0,S.jsx)(`p`,{className:`eyebrow`,children:`Human-led support, powered by AI.`}),(0,S.jsxs)(`h1`,{className:`mt-6 text-[2.6rem] font-extrabold leading-[1.03] sm:text-6xl lg:text-[4.4rem]`,children:[`Good support starts `,(0,S.jsx)(`span`,{className:`display-accent`,children:`with people.`})]}),(0,S.jsx)(`p`,{className:`mt-7 max-w-xl text-lg leading-relaxed text-on-dark-muted`,children:`Your customers want an answer, an update, or someone who will see things through. Our team handles your calls, chats, and emails, with AI helping behind the scenes.`}),(0,S.jsx)(`p`,{className:`mt-4 max-w-xl font-semibold text-on-dark`,children:`People lead the conversation. Technology helps with the routine work.`})]}),(0,S.jsx)(`div`,{className:`hero-chat lg:self-center`,children:(0,S.jsx)(w,{})})]})})}
function k(){return(0,S.jsx)(`section`,{className:`section bg-card`,children:(0,S.jsxs)(`div`,{className:`container-site grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20`,children:[(0,S.jsx)(g,{className:`order-2 lg:order-1`,children:(0,S.jsx)(`img`,{src:T,alt:`A customer support agent helping customers by email, chat, and phone`,className:`mx-auto w-full max-w-xl`,loading:`lazy`,decoding:`async`,width:1920,height:1152})}),(0,S.jsxs)(`div`,{className:`order-1 lg:order-2`,children:[(0,S.jsxs)(_,{eyebrow:`Meet Fixly 247`,title:`Your support team, working your way`,children:[(0,S.jsx)(`p`,{children:`We answer customer questions, keep track of follow-ups, and help manage appointments. We learn how your business works so our replies sound like you.`}),(0,S.jsx)(`p`,{children:`AI and automation help with repetitive work. Our people stay responsible for the response, the details, and knowing when to bring an issue back to you.`})]}),(0,S.jsx)(g,{className:`mt-8`,children:(0,S.jsx)(r,{to:`/about`,className:`text-link`,children:`More about us`})})]})]})})}
function A(){return(0,S.jsx)(`section`,{className:`section fx-services-section fx-home-offer`,children:(0,S.jsxs)(`div`,{className:`container-site`,children:[(0,S.jsxs)(_,{eyebrow:`What we offer`,title:`The everyday support your business needs`,children:[(0,S.jsx)(`p`,{children:`A customer needs an update. An appointment needs moving. A return needs a clear next step. We take care of those conversations on your behalf, following your processes and your tone.`}),(0,S.jsx)(`p`,{children:`Choose the help you need, from one support channel to a broader part of your day-to-day workload. Real people lead the work, with AI and automation helping where they fit.`})]}),(0,S.jsx)(`div`,{className:`mt-8`,children:(0,S.jsx)(i,{to:`/services`,variant:`navy`,children:`Explore all services`})})]})})}
var M=[{title:`You get time back.`,text:`Replying to customers, returning calls and chasing follow-ups adds up. Handing it over frees your hours for sales, operations and planning.`},{title:`You add support without hiring a team.`,text:`Recruiting, training and managing support staff is a project in itself. Outsourcing lets you scale up or down as your needs change.`},{title:`Customers hear from you consistently.`,text:`We agree your tone and key information at the start, so customers get clear, courteous answers whoever handles the conversation.`}];function N(){return(0,S.jsx)(`section`,{className:`section bg-tint`,children:(0,S.jsxs)(`div`,{className:`container-site`,children:[(0,S.jsx)(_,{eyebrow:`Why outsource`,title:`Why businesses outsource customer support`}),(0,S.jsx)(m,{className:`mt-14 grid gap-10 md:grid-cols-3 md:gap-8`,children:M.map(e=>(0,S.jsxs)(h,{className:`border-t-2 border-primary pt-6`,children:[(0,S.jsx)(`h3`,{className:`text-xl font-bold`,children:e.title}),(0,S.jsx)(`p`,{className:`mt-3 leading-relaxed text-muted-foreground`,children:e.text})]},e.title))}),(0,S.jsx)(g,{delay:.1,className:`mt-10`,children:(0,S.jsxs)(r,{to:`/why-choose-us`,className:`text-link`,children:[`Why choose Fixly 247`]})})]})})}function P(){return(0,S.jsx)(`section`,{id:`how-it-works`,className:`section bg-navy on-dark`,"data-header-tone":`dark`,children:(0,S.jsxs)(`div`,{className:`container-site`,children:[(0,S.jsx)(_,{eyebrow:`How it works`,title:`A few conversations. A clear plan.`,children:(0,S.jsx)(`p`,{className:`text-on-dark-muted`,children:`Together we decide which routine tasks can be automated and which conversations need a person. Then we agree on the handoff and prepare your support team.`})}),(0,S.jsx)(`div`,{className:`fx-process-stack`,children:c.map((item,index)=>(0,S.jsxs)(`article`,{className:`fx-process-card`,style:{"--stack-index":index},children:[(0,S.jsxs)(`span`,{className:`step-label`,children:[`Step `,index+1]}),(0,S.jsx)(`h3`,{className:`mt-4 text-xl font-bold text-on-dark md:text-3xl`,children:item.title}),(0,S.jsx)(`p`,{className:`mt-4 text-lg leading-relaxed text-on-dark-muted`,children:item.description})]},item.title))})]})})}
function F(){return(0,S.jsx)(`section`,{className:`fx-clients-strip bg-card`,"aria-labelledby":`our-clients`,children:(0,S.jsxs)(`div`,{className:`container-site`,children:[(0,S.jsx)(`h2`,{id:`our-clients`,children:`Our Clients`}),(0,S.jsx)(`ul`,{className:`fx-client-list`,children:[...d,...d].map((client,index)=>(0,S.jsx)(`li`,{"aria-hidden":index>=d.length||undefined,children:(0,S.jsx)(`img`,{...clientArtwork[client.name],alt:client.name,loading:`lazy`,decoding:`async`,className:`fx-client-logo client-logo--${client.shape}`})},index))})]})})}
function I(){return(0,S.jsx)(`section`,{className:`section`,children:(0,S.jsx)(`div`,{className:`container-site`,children:(0,S.jsxs)(g,{className:`grid items-end gap-10 md:grid-cols-[1.5fr_1fr]`,children:[(0,S.jsxs)(`div`,{children:[(0,S.jsxs)(`h2`,{className:`text-3xl font-extrabold leading-tight md:text-5xl`,children:[`Tell us where you need `,(0,S.jsx)(`span`,{className:`display-accent`,children:`a hand.`})]}),(0,S.jsx)(`p`,{className:`mt-5 max-w-xl text-lg text-muted-foreground`,children:`Tell us what your team is handling and where you could use some help. We can work out the right support together.`})]}),(0,S.jsx)(`div`,{className:`md:justify-self-end`,children:(0,S.jsx)(i,{to:`/contact`,variant:`navy`,children:`Contact us`})})]})})})}export{D as component};