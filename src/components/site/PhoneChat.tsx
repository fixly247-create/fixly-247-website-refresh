import { CheckCheck, Pause, Play } from "lucide-react";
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

/** Animated smartphone showing a looping support chat. Pausable; static for reduced-motion visitors. */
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

  const next = messages[shown];
  return (
    <div className="phone-wrap">
      <div className="phone" aria-label="Example customer support chat" role="img">
        <div className="phone__notch" />
        <div className="phone__screen">
          <div className="phone__bar">
            <span className="phone__avatar">F</span>
            <div className="min-w-0">
              <p className="phone__title">Fixly 247 Support</p>
              <p className="phone__status">{typing ? "typing…" : "Online"}</p>
            </div>
            <span className="phone__topic">{CONVERSATIONS[conv]!.name}</span>
          </div>
          <div className="phone__chat" key={conv}>
            {messages.slice(0, shown).map((m, i) => (
              <div key={i} className={`bubble bubble--${m.from}`}>
                {m.text}
                {m.from === "customer" && (
                  <span className="bubble__meta"><CheckCheck className={i < shown - 1 || shown === messages.length ? "is-read" : ""} /></span>
                )}
              </div>
            ))}
            {typing && next && (
              <div className={`bubble bubble--${next.from} bubble--typing`} aria-hidden="true">
                <span /><span /><span />
              </div>
            )}
          </div>
          <div className="phone__input">Type a message…</div>
        </div>
      </div>
      <span className="phone-notify" key={`n-${conv}`} aria-hidden="true">New message</span>
      <button type="button" className="phone-toggle" onClick={() => setPlaying((p) => !p)}>
        {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
        {playing ? "Pause chat" : "Play chat"}
      </button>
    </div>
  );
}
