"use client";
import Link from "next/link";
import { useState } from "react";
import { QUOTE_TYPES, QUOTE_LENGTHS, QUOTE_SPEEDS } from "@/lib/pricing";
import { Price, useCurrency } from "@/components/Currency";
import styles from "./quote.module.css";

export default function QuoteCalculator() {
  const { currency } = useCurrency();
  const [type, setType] = useState<string>("commercial");
  const [length, setLength] = useState<string>("30s");
  const [qty, setQty] = useState(1);
  const [speed, setSpeed] = useState<string>("standard");
  const t = QUOTE_TYPES.find(x => x.id === type)!;
  const l = QUOTE_LENGTHS.find(x => x.id === length)!;
  const s = QUOTE_SPEEDS.find(x => x.id === speed)!;
  const total = Math.round(t.baseBDT * l.multiplier * qty * s.multiplier);
  const href = `/contact?plan=${encodeURIComponent(t.label)}&type=${type}&length=${length}&qty=${qty}&speed=${speed}&currency=${currency}`;

  const group = (label: string, options: readonly { id: string; label: string }[], value: string, set: (v: string) => void) => (
    <fieldset className={styles.group}><legend>{label}</legend>
      <div className={styles.pills}>
        {options.map(o => (
          <button key={o.id} type="button" aria-pressed={value === o.id}
            className={`${styles.pill} ${value === o.id ? styles.pillOn : ""}`} onClick={() => set(o.id)}>{o.label}</button>
        ))}
      </div>
    </fieldset>
  );

  return (
    <section className="section" aria-labelledby="quote-heading"><div className="wrap">
      <p className="eyebrow" data-reveal>Instant estimate</p>
      <h2 id="quote-heading" data-reveal style={{ margin: "16px 0 36px" }}>Know the price <em>before the call.</em></h2>
      <div className={styles.layout}>
        <div className={styles.controls} data-reveal>
          {group("Ad type", QUOTE_TYPES, type, setType)}
          {group("Length", QUOTE_LENGTHS, length, setLength)}
          <fieldset className={styles.group}><legend>Quantity</legend>
            <div className={styles.stepper}>
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span aria-live="polite">{qty}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => setQty(q => Math.min(10, q + 1))}>+</button>
            </div>
          </fieldset>
          {group("Speed", QUOTE_SPEEDS, speed, setSpeed)}
        </div>
        <aside className={styles.summary} data-reveal aria-live="polite">
          <p className={styles.sumLabel}>Estimated total</p>
          <p className={styles.total}><Price bdt={total} /></p>
          <p className={styles.sumMeta}>{qty} × {t.label} · {l.label} · {s.label}</p>
          <p className={styles.disclaimer}>Estimate only. Fixed quote within 24 hours.</p>
          <Link href={href} className="btn btn-gold">Get this quote ↗</Link>
        </aside>
      </div>
      <div className={styles.mobileBar} aria-live="polite">
        <span><Price bdt={total} /></span>
        <Link href={href} className="btn btn-gold">Get this quote</Link>
      </div>
    </div></section>
  );
}
