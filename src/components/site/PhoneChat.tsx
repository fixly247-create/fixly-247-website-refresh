import { useEffect, useState } from "react";

type Msg = { from: "customer" | "agent"; text: string };

const CONVERSATIONS: {name:string; channel:string; messages:Msg[]}[] = [
  {
    "name": "Where is my order?",
    "channel": "Email",
    "messages": [
      {
        "from": "customer",
        "text": "Could you check whether order #48213 has shipped?"
      },
      {
        "from": "agent",
        "text": "I checked with dispatch. Your parcel is on its way and is due Thursday. I’ve emailed your tracking link."
      }
    ]
  },
  {
    "name": "Appointment scheduling",
    "channel": "Live chat",
    "messages": [
      {
        "from": "customer",
        "text": "Can I move my appointment to Saturday?"
      },
      {
        "from": "agent",
        "text": "Of course. Would 10 am work for you?"
      },
      {
        "from": "customer",
        "text": "That’s perfect, thank you!"
      },
      {
        "from": "agent",
        "text": "You’re booked. Your confirmation is on its way."
      }
    ]
  }
];
export function PhoneChat() {
  const [conv, setConv] = useState(0);
  const [shown, setShown] = useState(1);
  const [typing, setTyping] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(CONVERSATIONS[0]!.messages.length);
    } else setPlaying(true);
  }, []);

  const messages = CONVERSATIONS[conv]!.messages;

  useEffect(() => {
    if (!playing) return;
    let t: ReturnType<typeof setTimeout>;
    if (shown >= messages.length) {
      t = setTimeout(() => { setConv((c) => (c + 1) % CONVERSATIONS.length); setShown(1); }, 3200);
    } else if (!typing) {
      t = setTimeout(() => setTyping(true), 900);
    } else {
      t = setTimeout(() => { setTyping(false); setShown((s) => s + 1); }, 1500);
    }
    return () => clearTimeout(t);
  }, [playing, shown, typing, messages.length]);

  return (<section className="laptop-demo" aria-label="Example support workspace">
<header>Fixly 247 Support<button type="button" aria-label={playing ? "Pause demo" : "Play demo"} onClick={()=>setPlaying(!playing)}>{playing ? "Pause" : "Play"}</button></header>
<nav aria-label="Support channels">{CONVERSATIONS.map((item,i)=><button type="button" key={item.channel} aria-pressed={conv===i} onClick={()=>{setConv(i);setTyping(false);setShown(playing?1:item.messages.length)}}>{item.channel}</button>)}</nav>
<article><h2>{CONVERSATIONS[conv]!.name}</h2><ol key={conv} className={conv===1?"live-thread":""}>{messages.slice(0,shown).map((m,i)=><li key={i}><b>{m.from==="agent"?"Fixly support":"Customer"}</b>{m.text}</li>)}</ol></article>
</section>);
}
