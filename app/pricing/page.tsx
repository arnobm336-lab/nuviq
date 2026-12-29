import Link from "next/link";
import { Price } from "@/components/Currency";
import { services } from "@/lib/data";

const faqs: [string, string][] = [
  ["How much does an AI ad cost?", "It depends on format. Use the currency selector in the navbar — BDT, USD, EUR, GBP and INR all update instantly. Every price here is a starting point; you get a fixed quote in writing within 24 hours of your brief."],
  ["How fast is delivery?", "Most single projects land in 2–7 days. Monthly partners run on a 3–3 day turnaround per piece, with the first cut in 5 days."],
  ["What do you need from us?", "A 15-minute call and one photo of the product, the model or you. We write the script, build the references and send the first cut for approval."],
  ["Who owns the ad?", "You do. Every approved file is yours for digital use, with music and AI voices commercially licensed. Broadcast and OTT licensing is available on request."],
  ["What if we don't like the first cut?", "Two revision rounds are included on every piece. If it still misses the brief, we talk and fix it before any more money changes hands."],
];
export default function PricingPage() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <p className="eyebrow" data-reveal>Pricing</p>
        <h1 data-reveal style={{ marginTop: 18 }}>Honest prices.<br />Your currency.</h1>
        <p data-reveal>Switch currency in the navbar — every price follows.</p>
      </div></section>
      <section className="section" style={{ paddingTop: 20 }}><div className="wrap">
        <div className="cards">
          <article className="card" data-reveal>
            <div className="big-price">BDT 32,000</div><p className="per">/month</p>
            <Link href="/contact" className="btn btn-ghost" style={{ marginTop: 24 }}>Start with a call ↗</Link>
            <ul className="plan-features">
              <li>✓ 4 videos per month</li>
              <li>✓ 8 statics per month</li>
              <li>✓ 2 revision rounds</li>
              <li>✓ 3 day turnaround</li>
              <li>✓ Monthly strategy call</li>
            </ul>
          </article>
          <article className="card featured" data-reveal>
            <span className="chip">Most popular</span>
            <div className="big-price">BDT 60,000</div><p className="per">/month</p>
            <Link href="/contact" className="btn btn-gold" style={{ marginTop: 24 }}>Start with a call ↗</Link>
            <ul className="plan-features">
              <li>✓ 8 videos per month</li>
              <li>✓ 16 statics per month</li>
              <li>✓ 2 revision rounds</li>
              <li>✓ First cut in 5 days</li>
              <li>✓ Two calls a month</li>
            </ul>
          </article>
          <article className="card" data-reveal>
            <div className="big-price">BDT 110,000</div><p className="per">/month</p>
            <Link href="/contact" className="btn btn-ghost" style={{ marginTop: 24 }}>Start with a call ↗</Link>
            <ul className="plan-features">
              <li>✓ 16 videos per month</li>
              <li>✓ 30 statics per month</li>
              <li>✓ 3 revision rounds</li>
              <li>✓ 3 day turnaround</li>
              <li>✓ Weekly call</li>
            </ul>
          </article>
        </div>

        <div className="section-head" style={{ marginTop: 100 }}>
          <div><p className="eyebrow" data-reveal>Rate card</p><h2 data-reveal>Starting prices</h2></div>
        </div>
        <div className="service-list">
          {services.map(s => (
            <div key={s.slug} className="service-row" data-reveal>
              <span className="num">✦</span>
              <div className="service-main"><h3>{s.name}</h3><p className="service-delivery">Delivery time: {s.days}</p></div>
              <div className="service-price"><b><Price bdt={s.priceBDT} /></b><span>{s.unit}</span></div>
            </div>
          ))}
        </div>

      </div></section>
    </>
  );
}

