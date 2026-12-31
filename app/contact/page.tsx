"use client";
import { useEffect, useState } from "react";
import { useCurrency } from "@/components/Currency";
import { services } from "@/lib/data";

const PLAN_OPTIONS = [
  "AI Commercial 15–30 seconds — BDT 8,000", "AI Commercial 31–45 seconds — BDT 12,000", "AI Commercial 45–60 seconds — BDT 16,000",
  "AI OVC 15–30 seconds — BDT 10,000", "AI OVC 31–45 seconds — BDT 15,000", "AI OVC 46–60 seconds — BDT 20,000",
  "AI TVC 15–30 seconds — BDT 15,000", "AI TVC 31–45 seconds — BDT 22,500", "AI TVC 45–60 seconds — BDT 30,000",
  "Pop-up Commercial — start from BDT 5,000",
  "AI Product Photography 2 Images — BDT 500", "AI Product Photography 5 Images — BDT 1,000", "AI Product Photography 10 Images — BDT 2,000",
  "Logo Design — BDT 2,000", "Banner Design — BDT 2,000", "Packaging Design — start from BDT 6,000",
  "Essential Combo — BDT 32,000/month", "Studio Pro Combo — BDT 60,000/month", "Scale Combo — BDT 110,000/month",
];
export default function ContactPage() {
  const { format, currency } = useCurrency();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [plan, setPlan] = useState("");
  const [price, setPrice] = useState("");
  const [addons, setAddons] = useState("");
  useEffect(() => { const q = new URLSearchParams(window.location.search); setPlan(q.get("plan") || ""); setPrice(q.get("price") || ""); setAddons(q.get("addons") || ""); }, []);
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info.nuviqaistudio@gmail.com";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    if (endpoint) {
      setSending(true);
      try {
        const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error("send failed");
        setSent(true);
        return;
      } catch { /* fall through to email draft so the brief is never lost */ }
      finally { setSending(false); }
    }
    const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent("New NUVIQ brief")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <p className="eyebrow" data-reveal>Book a call</p>
        <h1 data-reveal style={{ marginTop: 18 }}>Tell us what<br />you&apos;re selling.</h1>
        <p data-reveal>We reply within one business day with next steps and a fixed quote — no sales deck required. Budget ranges follow your selected currency ({currency}).</p>
      </div></section>
      <section className="section" style={{ paddingTop: 20 }}><div className="wrap">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 50 }}>
          {sent ? (
            <div className="card" data-reveal><span className="chip">Received</span><h3>Brief received ✦</h3>
              <p>Thanks — we&apos;ll reply within one business day with next steps and a fixed quote. </p></div>
          ) : (
            <form className="form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>Your name<input required name="name" placeholder="Full name" /></label>
                <label>Email<input required name="email" type="email" placeholder="you@brand.com" /></label>
              </div>
              <div className="form-grid">
                <label>Brand / company<input name="brand" placeholder="Brand name" /></label>
                <label>Service
                  <select name="service" value={plan ? `${plan} — BDT ${Number(price).toLocaleString("en-IN")}` : undefined} onChange={e => setPlan(e.target.value)}>{plan && <option>{plan} — BDT {Number(price).toLocaleString("en-IN")}</option>}{PLAN_OPTIONS.map(o => <option key={o}>{o}</option>)}{services.map(s => <option key={s.slug}>{s.name} — from {format(s.priceBDT)}</option>)}</select>
                </label>
              </div>
              <label>Budget range
                <select name="budget" key={currency}>
                  <option>{format(15000)} – {format(45000)}</option>
                  <option>{format(45000)} – {format(100000)}</option>
                  <option>{format(100000)} – {format(250000)}</option>
                  <option>{format(250000)}+</option>
                  <option>Monthly partner — {format(65000)}/month</option>
                </select>
              </label>
              {plan && <label>Selected plan<input name="plan" readOnly value={`${plan}${price ? ` — BDT ${Number(price).toLocaleString("en-IN")}` : ""}${addons ? ` (${addons})` : ""}`} /></label>}
              <label>About the project<textarea name="project" rows={5} placeholder="Product, audience, deadline, links…" /></label>
              <button className="btn btn-gold" type="submit" style={{ justifyContent: "center" }} disabled={sending}>{sending ? "Sending…" : "Send brief ↗"}</button>
            </form>
          )}
          <div>
            <div className="cards" style={{ gridTemplateColumns: "1fr" }}>
              <article className="card" data-reveal><span className="chip">What happens next</span><h3>Within 24 hours</h3>
                <ul><li>We review your brief and references</li><li>A 15-minute call to lock the idea</li><li>Fixed quote in writing — no surprises</li><li>First cut in as little as 5 days</li></ul></article>
              <article className="card" data-reveal><span className="chip">Prefer email?</span><h3>{contactEmail}</h3>
                <p>Send a product photo and your deadline — that is genuinely all we need to start.</p></article>
            </div>
          </div>
        </div>
      </div></section>
    </>
  );
}


