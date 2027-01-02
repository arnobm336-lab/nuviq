"use client";
import Link from "next/link";
import { useState } from "react";
import { Price, useCurrency } from "@/components/Currency";

const COMBO = [
  { price: "BDT 32,000", cta: "btn-ghost", features: ["4 videos per month", "8 statics per month", "2 revision rounds", "3 day turnaround", "Monthly strategy call"] },
  { price: "BDT 60,000", cta: "btn-gold", chip: "Most popular", features: ["8 videos per month", "16 statics per month", "2 revision rounds", "First cut in 5 days", "Two calls a month"] },
  { price: "BDT 110,000", cta: "btn-ghost", features: ["16 videos per month", "30 statics per month", "3 revision rounds", "3 day turnaround", "Weekly call"] },
];

const PHOTO = [
  { name: "2 Images", price: "BDT 500", desc: "Two studio-grade product images, ready for ads and listings." },
  { name: "5 Images", price: "BDT 1,000", desc: "Five angles and scenes for a complete product story." },
  { name: "10 Images", price: "BDT 2,000", desc: "A full campaign set — hero, lifestyle and detail shots.", chip: "Most popular" },
];

const VIDEO: Record<string, { label: string; desc: string; tiers: { name: string; price: string }[] }> = {
  commercial: {
    label: "AI Commercial",
    desc: "Cinematic product commercials for social and digital campaigns.",
    tiers: [
      { name: "15–30 seconds", price: "BDT 8,000" },
      { name: "31–45 seconds", price: "BDT 12,000" },
      { name: "45–60 seconds", price: "BDT 16,000" },
    ],
  },
  ovc: {
    label: "AI OVC",
    desc: "Online video commercials built to stop the scroll and sell.",
    tiers: [
      { name: "15–30 seconds", price: "BDT 10,000" },
      { name: "31–45 seconds", price: "BDT 15,000" },
      { name: "46–60 seconds", price: "BDT 20,000" },
    ],
  },
  tvc: {
    label: "AI TVC",
    desc: "Broadcast-ready television commercials with premium finishing.",
    tiers: [
      { name: "15–30 seconds", price: "BDT 15,000" },
      { name: "31–45 seconds", price: "BDT 22,500" },
      { name: "45–60 seconds", price: "BDT 30,000" },
    ],
  },
  popup: {
    label: "Pop-up Commercial",
    desc: "Eye-catching pop-up style commercials for feeds and stories.",
    tiers: [{ name: "Start from", price: "BDT 5,000" }],
  },
};

const ADDONS = [
  ["Complex product accuracy", "BDT 3,000"],
  ["Additional revision round", "BDT 1,000"],
  ["Fast delivery", "20% of the production total"],
];


function TierCard({ label, tier }: { label: string; tier: { name: string; price: string } }) {
  const { format } = useCurrency();
  const base = Number(tier.price.replace(/[^0-9]/g, "")) || 0;
  const [sel, setSel] = useState<string[]>([]);
  const toggle = (k: string) => setSel(prev => prev.includes(k) ? prev.filter(x => x !== k) : [...prev, k]);
  const extra = (sel.includes("accuracy") ? 3000 : 0) + (sel.includes("revision") ? 1000 : 0);
  const subtotal = base + extra;
  const fastRate = label === "Pop-up Commercial" ? 1.25 : 1.2;
  const total = sel.includes("fast") ? Math.round(subtotal * fastRate) : subtotal;
  const names: Record<string, string> = { accuracy: "Complex product accuracy (+BDT 3,000)", revision: "Additional revision (+BDT 1,000)", fast: label === "Pop-up Commercial" ? "Fast delivery (+25%)" : "Fast delivery (+20%)" };
  const href = base ? `/contact?plan=${encodeURIComponent(`${label} ${tier.name}`)}&price=${total}${sel.length ? `&addons=${encodeURIComponent(sel.map(k => names[k]).join(", "))}` : ""}` : "/contact";
  return (
    <article className="card">
      <h3>{label}</h3>
      <p className="per">{tier.name}</p>
      <div className="big-price">{base ? format(total) : tier.price}</div>
      <div className="card-addons">
        <p className="addons-title">Production Add-ons</p>
        {Object.entries(names).filter(([k]) => !(label === "Pop-up Commercial" && k === "accuracy")).map(([k, n]) => (
          <label key={k} className="addon-check">
            <input type="checkbox" checked={sel.includes(k)} onChange={() => toggle(k)} />
            <span>{n}</span>
          </label>
        ))}
      </div>
      <Link href={href} className="btn btn-order" style={{ marginTop: 24 }}>Order now ↗</Link>
    </article>
  );
}

export default function PricingPlans() {
  const [mode, setMode] = useState<"single" | "combo">("single");
  const [studio, setStudio] = useState<"photo" | "video" | "designs">("video");
  const [video, setVideo] = useState<keyof typeof VIDEO>("commercial");
  return (
    <div className="pricing-scope">
      <div className="pricing-toggle" role="tablist" aria-label="Pricing type">
        <button type="button" role="tab" aria-selected={mode === "single"} className={mode === "single" ? "active" : ""} onClick={() => setMode("single")}>Individual Plan</button>
        <button type="button" role="tab" aria-selected={mode === "combo"} className={mode === "combo" ? "active" : ""} onClick={() => setMode("combo")}>Combo Package</button>
      </div>

      {mode === "combo" ? (
        <>
        <div className="cards">
          {COMBO.map(plan => (
            <article key={plan.price} className={`card ${plan.cta === "btn-gold" ? "featured" : ""}`}>
              {plan.chip && <span className="chip">{plan.chip}</span>}
              <div className="big-price"><Price bdt={Number(plan.price.replace(/[^0-9]/g, ""))} /></div><p className="per">/month</p>
              <Link href="/contact" className="btn btn-order" style={{ marginTop: 24 }}>Order now ↗</Link>
              <ul className="plan-features">{plan.features.map(f => <li key={f}>✓ {f}</li>)}</ul>
            </article>
          ))}
        </div>
        <p className="included-note">✓ Advanced script &amp; storyboard and character consistency development are already included in every package.</p>
        </>
      ) : (
        <>
          <label className="pricing-select">
            <select value={studio} onChange={e => setStudio(e.target.value as typeof studio)} aria-label="Choose studio">
              <option value="video">AI Videography Studio</option>
              <option value="designs">Designs</option>
              <option value="photo">AI Product Photography Studio</option>
            </select>
          </label>
          <div className="pricing-pills">
            <button type="button" className={studio === "video" ? "active" : ""} onClick={() => setStudio("video")}>AI Videography Studio</button>
            <button type="button" className={studio === "designs" ? "active" : ""} onClick={() => setStudio("designs")}>Designs</button>
            <button type="button" className={studio === "photo" ? "active" : ""} onClick={() => setStudio("photo")}>AI Product Photography Studio</button>
          </div>

          {studio === "designs" ? (
            <div className="cards">
              {[
                { name: "Logo Design", price: 2000, desc: "A distinctive, memorable logo crafted around your brand story." },
                { name: "Banner Design", price: 2000, desc: "Scroll-stopping banners for Facebook, Instagram and web." },
                { name: "Packaging Design", price: 6000, desc: "Start from — complete packaging design that stands out on the shelf." },
              ].map(d => (
                <article key={d.name} className="card">
                  <h3>{d.name}</h3>
                  <div className="big-price"><Price bdt={d.price} /></div>
                  <p className="per">{d.desc}</p>
                  <Link href={`/contact?plan=${encodeURIComponent(d.name)}&price=${d.price}`} className="btn btn-order" style={{ marginTop: 24 }}>Order now ↗</Link>
                </article>
              ))}
            </div>
          ) : studio === "photo" ? (
            <div className="cards">
              {PHOTO.map(p => (
                <article key={p.name} className={`card ${p.chip ? "featured" : ""}`}>
                  {p.chip && <span className="chip">{p.chip}</span>}
                  <h3>{p.name}</h3>
                  <div className="big-price"><Price bdt={Number(p.price.replace(/[^0-9]/g, ""))} /></div>
                  <p className="per">{p.desc}</p>
                  <Link href="/contact" className="btn btn-order" style={{ marginTop: 24 }}>Order now ↗</Link>
                </article>
              ))}
            </div>
          ) : (
            <>
              <label className="pricing-select">
                <select value={video} onChange={e => setVideo(e.target.value as keyof typeof VIDEO)} aria-label="Choose video type">
                  {(Object.keys(VIDEO) as (keyof typeof VIDEO)[]).map(k => <option key={k} value={k}>{VIDEO[k].label}</option>)}
                </select>
              </label>
              <div className="pricing-pills">
                {(Object.keys(VIDEO) as (keyof typeof VIDEO)[]).map(k => (
                  <button key={k} type="button" className={video === k ? "active" : ""} onClick={() => setVideo(k)}>{VIDEO[k].label}</button>
                ))}
              </div>
              <p className="pricing-desc">{VIDEO[video].desc}</p>
              <div className="cards">
                {VIDEO[video].tiers.map(t => (
                  <TierCard key={t.name} label={VIDEO[video].label} tier={t} />
                ))}
              </div>
              <p className="included-note">✓ Advanced script &amp; storyboard and character consistency development are already included in every production.</p>
            </>
          )}
        </>
      )}
    </div>
  );
}
