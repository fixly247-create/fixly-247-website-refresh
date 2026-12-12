import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

type Msg = { from: "customer" | "agent"; text: string };

const CONVERSATIONS: { name: string; messages: Msg[] }[] = [
  {
    name: "Order enquiry",
    messages: [
      { from: "customer", text: "Hi! My order hasn't arrived yet. Can you check it for me?" },
      { from: "agent", text: "Of course! Could you share your order number, please?" },
      { from: "customer", text: "Sure, it's #48213." },
      { from: "agent", text: "Thanks! It's out for delivery and should reach you today. 📦" },
    ],
  },
  {
    name: "Service question",
    messages: [
      { from: "customer", text: "Do you offer weekend appointments?" },
      { from: "agent", text: "Yes, we do! Saturday mornings are available. Shall I book one?" },
      { from: "customer", text: "Yes please, 10 am works." },
      { from: "agent", text: "Done ✅ You'll receive a confirmation email shortly." },
    ],
  },
  {
    name: "Billing help",
    messages: [
      { from: "customer", text: "I was charged twice this month." },
      { from: "agent", text: "Sorry about that! Let me look into it right away." },
      { from: "agent", text: "I've found the duplicate and requested a refund for you." },
      { from: "customer", text: "That was quick, thank you! 🙌" },
    ],
  },
];

/** Support inbox showing a looping support chat. Pausable; static for reduced-motion visitors. */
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

  return (
    <section className="fx-inbox" aria-label="Example support conversation">
      <header><span>Fixly 247 / Support inbox</span>
        <button type="button" aria-label={playing ? "Pause conversation" : "Play conversation"} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={16}/> : <Play size={16}/>}
        </button>
      </header>
      <div className="fx-ticket">
        <small>Ticket #{48213 + conv}</small>
        <h2>{CONVERSATIONS[conv]!.name}</h2>
        <ol key={conv}>{messages.slice(0, shown).map((m, i) => (
          <li key={i} data-from={m.from}><b>{m.from === "agent" ? "Fixly support" : "Customer"}</b><p>{m.text}</p></li>
        ))}</ol>
        <small>{typing ? "Writing a reply…" : shown === messages.length ? "Conversation complete" : "Conversation open"}</small>
      </div>
    </section>
  );
}
