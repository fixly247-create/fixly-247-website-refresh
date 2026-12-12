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
    "name": "Account access",
    "channel": "Live chat",
    "messages": [
      {
        "from": "customer",
        "text": "My sign-in link has expired. Can you help?"
      },
      {
        "from": "agent",
        "text": "I’ve sent a fresh link to your registered email. Please use the newest one."
      },
      {
        "from": "customer",
        "text": "I’m back in. Thank you!"
      }
    ]
  },
  {
    "channel": "E-commerce",
    "name": "Size exchange · Order #48213",
    "messages": [
      {
        "from": "customer",
        "text": "The jacket is too small. Could I exchange it for a medium?"
      },
      {
        "from": "agent",
        "text": "I checked your order and we have medium in stock. I’ve emailed a prepaid return label."
      },
      {
        "from": "customer",
        "text": "When will the replacement ship?"
      },
      {
        "from": "agent",
        "text": "Once the carrier scans your return, we’ll dispatch the medium and email your tracking link."
      }
    ]
  },
  {
    "channel": "Phone",
    "name": "Callback request",
    "messages": [
      {
        "from": "customer",
        "text": "I missed the technician’s call. Can someone ring me after three?"
      },
      {
        "from": "agent",
        "text": "I’ve logged your callback for after 3 pm and added your note so you won’t have to explain again."
      }
    ]
  },
  {
    "channel": "Scheduling",
    "name": "Move a booking",
    "messages": [
      {
        "from": "customer",
        "text": "Could I move my Thursday booking to Friday afternoon?"
      },
      {
        "from": "agent",
        "text": "Friday at 2 pm is available. Does that suit you?"
      },
      {
        "from": "customer",
        "text": "Yes, thank you."
      },
      {
        "from": "agent",
        "text": "You’re booked for Friday at 2. I’ve sent your updated confirmation."
      }
    ]
  },
  {
    "channel": "Lead outreach",
    "name": "Discovery call",
    "messages": [
      {
        "from": "customer",
        "text": "We’re interested in support during our evening rush."
      },
      {
        "from": "agent",
        "text": "Which hours are busiest, and how many calls do you receive?"
      },
      {
        "from": "customer",
        "text": "Around 30 calls between five and eight."
      },
      {
        "from": "agent",
        "text": "I’ve added those details to your discovery call so the team can discuss evening coverage."
      }
    ]
  },
  {
    "channel": "After-sales",
    "name": "Setup follow-up",
    "messages": [
      {
        "from": "customer",
        "text": "My new headset arrived, but nobody can hear me."
      },
      {
        "from": "agent",
        "text": "Could you select the headset under microphone input and try a test call?"
      },
      {
        "from": "customer",
        "text": "That worked. They can hear me now."
      },
      {
        "from": "agent",
        "text": "Glad it’s working. I’ve emailed those steps in case you need them again."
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
