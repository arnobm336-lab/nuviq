"use client";
import { useState } from "react";
const FAQS = [
  ["Do AI ads look fake?", "Not ours. A human director locks the characters, light and product details, and an editor finishes every frame — so the ad looks like a shoot, without one."],
  ["How much does an AI commercial cost in Bangladesh?", "AI Commercials start from BDT 8,000 (15–30 seconds), AI OVC from BDT 10,000, AI TVC from BDT 15,000 and Pop-up Commercials from BDT 5,000. Monthly combo packages start from BDT 32,000. Switch currency in the navbar to see prices in USD, EUR and more. Fixed quote before we start."],
  ["How fast is delivery?", "First cut in days — Essential combo turnaround is 3 days, and fast delivery is available as an add-on on individual productions."],
  ["What do you need from us?", "One photo of your product and a 15-minute call. We write the script, build the scenes and send the first cut for approval."],
  ["Who owns the ad?", "You do. Every plan includes a commercial license to run your ad anywhere."],
  ["What if I don't like the first cut?", "Revision rounds are included in every package — 2 rounds on Essential and Studio Pro, 3 on Scale. Extra revisions can be added to any production."],
];
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};
export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq"><div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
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
