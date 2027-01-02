"use client";
import { useEffect, useState } from "react";
import BookingCalendar from "@/components/BookingCalendar";

const PLAN_OPTIONS = [
  "AI Commercial", "AI OVC", "AI TVC", "Pop-up Commercial",
  "AI Product Photography", "Logo Design", "Banner Design", "Packaging Design",
  "Essential Combo", "Studio Pro Combo", "Scale Combo",
];
export default function ContactPage() {
  
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [plan, setPlan] = useState("");
  const [price, setPrice] = useState("");
  const [addons, setAddons] = useState("");
  const [booking, setBooking] = useState<{ date: string; time: string; zone: string } | null>(null);
  useEffect(() => { const q = new URLSearchParams(window.location.search); setPlan(q.get("plan") || ""); setPrice(q.get("price") || ""); setAddons(q.get("addons") || ""); }, []);
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info.nuviqaistudio@gmail.com";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setSending(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) { setSent(true); return; }
    } catch { /* fall through */ } finally { setSending(false); }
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
        <p data-reveal>We reply within one business day with next steps and a fixed quote — no sales deck required.</p>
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
                  <select name="service" value={plan || undefined} onChange={e => setPlan(e.target.value)}>{plan && !PLAN_OPTIONS.includes(plan) && <option>{plan}</option>}{PLAN_OPTIONS.map(o => <option key={o}>{o}</option>)}</select>
                </label>
              </div>
              <label>WhatsApp number<input name="whatsapp" type="tel" placeholder="+8801XXXXXXXXX" /></label>
              {plan && <label>Selected plan<input name="plan" readOnly value={`${plan}${addons ? ` (${addons})` : ""}`} /></label>}
              <BookingCalendar onConfirm={(date, time, zone) => setBooking({ date, time, zone })} />
              {booking && <label>Booked call<input readOnly value={`${booking.date} · ${booking.time} · ${booking.zone}`} /></label>}
              <input type="hidden" name="bookedDate" value={booking?.date || ""} />
              <input type="hidden" name="bookedTime" value={booking?.time || ""} />
              <input type="hidden" name="timezone" value={booking?.zone || ""} />
              <label>About the project<textarea name="project" rows={5} placeholder="Product, audience, deadline, links…" /></label>
              <button className="btn btn-gold" type="submit" style={{ justifyContent: "center" }} disabled={sending}>{sending ? "Sending…" : "Send a mail ↗"}</button>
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


