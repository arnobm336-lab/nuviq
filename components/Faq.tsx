"use client";
import { useState } from "react";
const FAQS = [
  ["Do AI ads look fake?", "Not ours. A human director locks the characters, light and product details, and an editor finishes every frame — so the ad looks like a shoot, without one."],
  ["How much does an ad cost?", "Essential $49/ad, Studio Pro $149/ad, Scale $399/ad. Switch currency in the navbar to see BDT prices. Fixed quote before we start."],
  ["How fast is delivery?", "Most ads ship in 2–5 days. Studio Pro and Scale include priority rendering."],
  ["What do you need from us?", "One photo of your product and a 15-minute call. We write the script, build the scenes and send the first cut for approval."],
  ["Who owns the ad?", "You do. Every plan includes a commercial license to run your ad anywhere."],
  ["What if I don't like the first cut?", "Revisions are included in every plan — 1 on Essential, 3 on Studio Pro, unlimited on Scale."],
];
export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq"><div className="wrap">
      <p className="eyebrow faq-eyebrow" data-reveal>Questions people ask</p>
      <h2 className="faq-title" data-reveal style={{ margin: "16px 0 34px" }}>Frequently asked <em>questions</em></h2>
      <div className="faq-list" data-reveal>
        {FAQS.map(([q, a], i) => (
          <div key={q} className={`faq-item ${open === i ? "open" : ""}`}>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              {q}<span>{open === i ? "−" : "+"}</span>
            </button>
            <div className="faq-a"><p>{a}</p></div>
          </div>
        ))}
      </div>
    </div></section>
  );
}
