"use client";
import { useEffect, useRef, useState } from "react";

const CONTACT_NUMBERS = "+880 1700-000001, +880 1800-000002, +880 1900-000003";
const ANSWERS: [RegExp, string][] = [
  [/price|cost|koto|dam|charge/i, "Thank you for your enquiry. Our packages are: Essential $49 per ad, Studio Pro $149 per ad (most popular), and Scale $399 per ad. You may use the currency switcher in the navbar to view prices in BDT."],
  [/time|day|delivery|fast|kobe/i, "Thank you for asking. Most ads are delivered within 2–5 working days, with priority rendering on Studio Pro and Scale packages."],
  [/service|ki|what.*make|offer/i, "We offer AI commercials, UGC ads, product films, vertical reels and motion/logo animation — all produced without a physical shoot."],
  [/hello|hi|assalamu|salam/i, "Hello, and welcome to NUVIQ AI Studio. Please ask me about our prices, services or delivery time."],
];
const FALLBACK = `Thank you for your message. For enquiries beyond prices, services and delivery time, please contact our team directly at ${CONTACT_NUMBERS} (WhatsApp available). We will be pleased to assist you personally.`;

export default function Floating() {
  const [pct, setPct] = useState(0);
  const [open, setOpen] = useState(false);
  const [chatShown, setChatShown] = useState(false); // appears after 10% scroll, then stays
  const [msgs, setMsgs] = useState<{ from: string; text: string }[]>([
    { from: "bot", text: "Hello, I'm the NUVIQ assistant. I can help with prices, services and delivery time." },
  ]);
  const [input, setInput] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.round((scrollY / max) * 100) : 0;
      setPct(p);
      if (p >= 10) setChatShown(true);
    };
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { boxRef.current?.scrollTo({ top: 99999, behavior: "smooth" }); }, [msgs, open]);

  const send = (text: string) => {
    const q = text.trim(); if (!q) return;
    const hit = ANSWERS.find(([re]) => re.test(q));
    setMsgs(m => [...m, { from: "user", text: q },
      { from: "bot", text: hit ? hit[1] : FALLBACK }]);
    setInput("");
  };

  return (
    <>
      <button className={`scroll-top ${pct > 4 ? "show" : ""}`} aria-label="Scroll to top"
        onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>
        <svg viewBox="0 0 44 44"><circle className="st-track" cx="22" cy="22" r="19" />
          <circle className="st-bar" cx="22" cy="22" r="19"
            strokeDasharray={`${(pct / 100) * 119.4} 119.4`} /></svg>
        <i>↑</i><span>{pct}%</span>
      </button>

      <div className={`chatbot ${open ? "open" : ""} ${chatShown ? "chat-in" : "chat-hidden"}`}>
        {open && (
          <div className="chat-panel">
            <div className="chat-head"><b>NUVIQ Assistant</b><span>Typically replies instantly</span>
              <button aria-label="Close chat" onClick={() => setOpen(false)}>✕</button></div>
            <div className="chat-msgs" ref={boxRef}>
              {msgs.map((m, i) => <p key={i} className={`chat-msg ${m.from}`}>{m.text}</p>)}
            </div>
            <div className="chat-quick">
              {["Prices?", "Delivery time?", "Services?"].map(q =>
                <button key={q} onClick={() => send(q)}>{q}</button>)}
            </div>
            <form className="chat-form" onSubmit={e => { e.preventDefault(); send(input); }}>
              <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask anything…" />
              <button aria-label="Send">➤</button>
            </form>
          </div>
        )}
        {!open && <button className="chat-popup" onClick={() => setOpen(true)}>
          <b>Have any questions?</b><span>Chat with us — replies instantly</span>
        </button>}
        <button className="chat-fab" aria-label="Open chat" onClick={() => setOpen(!open)}>
          {open ? "✕" : "💬"}
        </button>
      </div>
    </>
  );
}
