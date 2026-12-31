"use client";
import { useEffect, useRef, useState } from "react";

const WHATSAPP_NUMBER = "+8801619963669";
const CONTACT_NUMBERS = "+8801619963669, +8801812125414, +8801843377575";
const ANSWERS: [RegExp, string][] = [
  [/time|day|delivery|fast|kobe/i, "Thank you for asking. Most ads are delivered within 2–5 working days, with priority rendering on Studio Pro and Scale packages."],
  [/service|ki|what.*make|offer/i, "We offer AI commercials, OVC, TVC, pop-up commercials, UGC ads, product films, vertical reels, AI product photography, logo design, banner design, product design, packaging design, service creative banners, pop-up design and motion video — all produced without a physical shoot."],
  [/hello|hi|assalamu|salam/i, "Hello, and welcome to NUVIQ AI Studio. Please ask me about our prices, services or delivery time."],
];

const PRICE_FLOW: Record<string, { text: string; options: string[] }> = {
  start: { text: "Thank you for asking about our prices. Would you like an Individual Plan or a Combo Package?", options: ["Individual Plan", "Combo Package"] },
  combo: { text: "Our Combo Packages (monthly):\n• Essential — BDT 32,000/month: 4 videos, 8 statics, 2 revision rounds, 3 day turnaround, monthly strategy call.\n• Studio Pro — BDT 60,000/month: 8 videos, 16 statics, 2 revision rounds, first cut in 5 days, two calls a month.\n• Scale — BDT 110,000/month: 16 videos, 30 statics, 3 revision rounds, 3 day turnaround, weekly call.\nAdvanced script, storyboard and character consistency development are included in every package.", options: ["Individual Plan", "Prices?"] },
  individual: { text: "For the Individual Plan, which do you need — AI Videography Studio, AI Product Photography Studio or Designs?", options: ["AI Videography Studio", "AI Product Photography Studio", "Designs"] },
  photo: { text: "AI Product Photography Studio pricing:\n• 2 Images — BDT 500\n• 5 Images — BDT 1,000\n• 10 Images — BDT 2,000", options: ["AI Videography Studio", "Combo Package"] },
  designs: { text: "Designs pricing:\n• Logo Design — BDT 2,000\n• Banner Design — BDT 2,000\n• Packaging Design — start from BDT 6,000", options: ["AI Videography Studio", "AI Product Photography Studio", "Combo Package"] },
  video: { text: "AI Videography Studio — which format do you need?", options: ["AI Commercial", "AI OVC", "AI TVC", "Pop-up Commercial"] },
  commercial: { text: "AI Commercial pricing:\n• 15–30 seconds — BDT 8,000\n• 31–45 seconds — BDT 12,000\n• 45–60 seconds — BDT 16,000\nAdd-ons: complex product accuracy +BDT 3,000, additional revision +BDT 1,000, fast delivery +20%.", options: ["AI OVC", "AI TVC", "Pop-up Commercial", "Combo Package"] },
  ovc: { text: "AI OVC pricing:\n• 15–30 seconds — BDT 10,000\n• 31–45 seconds — BDT 15,000\n• 46–60 seconds — BDT 20,000\nAdd-ons: complex product accuracy +BDT 3,000, additional revision +BDT 1,000, fast delivery +20%.", options: ["AI Commercial", "AI TVC", "Pop-up Commercial", "Combo Package"] },
  tvc: { text: "AI TVC pricing:\n• 15–30 seconds — BDT 15,000\n• 31–45 seconds — BDT 22,500\n• 45–60 seconds — BDT 30,000\nAdd-ons: complex product accuracy +BDT 3,000, additional revision +BDT 1,000, fast delivery +20%.", options: ["AI Commercial", "AI OVC", "Pop-up Commercial", "Combo Package"] },
  popup: { text: "Pop-up Commercial pricing:\n• Start from BDT 5,000\nAdd-ons: additional revision +BDT 1,000, fast delivery +25%.", options: ["AI Commercial", "AI OVC", "AI TVC", "Combo Package"] },
};
const FLOW_KEYS: Record<string, string> = {
  "combo package": "combo", "individual plan": "individual",
  "ai videography studio": "video", "ai product photography studio": "photo",
  "designs": "designs", "ai commercial": "commercial", "ai ovc": "ovc", "ai tvc": "tvc", "pop-up commercial": "popup",
};
const FALLBACK = `Thank you for your message. For anything beyond prices, services and delivery time, you are welcome to message us on WhatsApp or call us directly for personal assistance: ${CONTACT_NUMBERS}. Our team will be pleased to help you.`;

export default function Floating() {
  const [pct, setPct] = useState(0);
  const [open, setOpen] = useState(false);
  const [chatShown, setChatShown] = useState(false); // appears after 10% scroll
  const [chatVisible, setChatVisible] = useState(true); // 10s visible / 8s hidden cycle
  const [msgs, setMsgs] = useState<{ from: string; text: string }[]>([
    { from: "bot", text: "Hello, I'm the NUVIQ assistant. I can help with prices, services and delivery time." },
  ]);
  const [input, setInput] = useState("");
  const [quick, setQuick] = useState<string[]>(["Prices?", "Delivery time?", "Services?"]);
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
  // Chatbot pattern: visible 10s, hidden 8s, repeat. Stays visible while open.
  useEffect(() => {
    if (!chatShown || open) { setChatVisible(true); return; }
    const t = setTimeout(() => setChatVisible(v => !v), chatVisible ? 10000 : 8000);
    return () => clearTimeout(t);
  }, [chatShown, open, chatVisible]);

  const send = (text: string) => {
    const q = text.trim(); if (!q) return;
    const flowKey = FLOW_KEYS[q.toLowerCase()] || (/price|cost|koto|dam|charge/i.test(q) ? "start" : "");
    if (flowKey) {
      const step = PRICE_FLOW[flowKey];
      setMsgs(m => [...m, { from: "user", text: q }, { from: "bot", text: step.text }]);
      setQuick(step.options);
    } else {
      const hit = ANSWERS.find(([re]) => re.test(q));
      setMsgs(m => [...m, { from: "user", text: q },
        { from: "bot", text: hit ? hit[1] : FALLBACK }]);
      setQuick(["Prices?", "Delivery time?", "Services?"]);
    }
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

      <div className={`chatbot ${open ? "open" : ""} ${chatShown && (chatVisible || open) ? "chat-in" : "chat-hidden"}`}>
        {open && (
          <div className="chat-panel">
            <div className="chat-head"><b>NUVIQ Assistant</b><span>Typically replies instantly</span>
              <button aria-label="Close chat" onClick={() => setOpen(false)}>✕</button></div>
            <div className="chat-msgs" ref={boxRef}>
              {msgs.map((m, i) => <p key={i} className={`chat-msg ${m.from}`}>{m.text}</p>)}
            </div>
            <div className="chat-quick">
              {quick.map(q =>
                <button key={q} onClick={() => send(q)}>{q}</button>)}
            </div>
            <a className="chat-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}`}
              target="_blank" rel="noreferrer" aria-label={`Chat on WhatsApp ${WHATSAPP_NUMBER}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" /></svg>
              <span>Chat on WhatsApp<small>{WHATSAPP_NUMBER}</small></span>
            </a>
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
