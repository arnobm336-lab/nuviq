"use client";
import Link from "next/link";
import { useState } from "react";
import { VIDEO_TYPES, PHOTO_OPTIONS, DESIGN_OPTIONS, COMBO_OPTIONS, ADDONS, type QuoteOption } from "@/lib/pricing";
import { Price, useCurrency } from "@/components/Currency";
import styles from "./quote.module.css";

export default function QuoteCalculator() {
  const { currency } = useCurrency();
  const [plan, setPlan] = useState("individual");       // individual | combo
  const [studio, setStudio] = useState("videography");  // videography | photography | designs
  const [vtype, setVtype] = useState("commercial");
  const [tier, setTier] = useState("15-30s");
  const [option, setOption] = useState("2");
  const [combo, setCombo] = useState("essential");
  const [qty, setQty] = useState(1);
  const [complex, setComplex] = useState(false);
  const [revision, setRevision] = useState(false);
  const [fast, setFast] = useState(false);

  const vt = VIDEO_TYPES.find(x => x.id === vtype)!;
  const activeTier = vt.tiers.find(x => x.id === tier) ?? vt.tiers[0];
  const flat: QuoteOption[] = studio === "photography" ? PHOTO_OPTIONS : DESIGN_OPTIONS;
  const activeFlat = flat.find(x => x.id === option) ?? flat[0];
  const activeCombo = COMBO_OPTIONS.find(x => x.id === combo)!;

  let base = 0, label = "";
  if (plan === "combo") { base = activeCombo.priceBDT; label = `${activeCombo.label} Combo / month`; }
  else if (studio === "videography") { base = activeTier.priceBDT; label = `${vt.label} ${activeTier.label}`; }
  else { base = activeFlat.priceBDT; label = activeFlat.label; }

  let total = base * qty;
  if (plan === "individual" && studio === "videography") {
    if (complex && !vt.popup) total += ADDONS.complexBDT * qty;
    if (revision) total += ADDONS.revisionBDT * qty;
    if (fast) total = Math.round(total * (1 + (vt.popup ? ADDONS.popupFastRate : ADDONS.fastRate)));
  }
  const href = `/contact?plan=${encodeURIComponent(label)}&qty=${qty}&currency=${currency}`;

  const pills = (options: { id: string; label: string }[], value: string, set: (v: string) => void) => (
    <div className={styles.pills}>{options.map(o => (
      <button key={o.id} type="button" aria-pressed={value === o.id}
        className={`${styles.pill} ${value === o.id ? styles.pillOn : ""}`} onClick={() => set(o.id)}>{o.label}</button>
    ))}</div>
  );

  return (
    <section aria-labelledby="quote-heading" style={{ marginBottom: 56 }}>
      <p className="eyebrow" data-reveal>Instant estimate</p>
      <h2 id="quote-heading" data-reveal style={{ margin: "16px 0 36px" }}>Know the price <em>before the call.</em></h2>
      <div className={styles.layout}>
        <div className={styles.controls} data-reveal>
          <fieldset className={styles.group}><legend>Plan</legend>
            {pills([{ id: "individual", label: "Individual Plan" }, { id: "combo", label: "Combo Package" }], plan, setPlan)}
          </fieldset>
          {plan === "combo" ? (
            <fieldset className={styles.group}><legend>Combo package (monthly)</legend>
              {pills(COMBO_OPTIONS, combo, setCombo)}</fieldset>
          ) : (<>
            <fieldset className={styles.group}><legend>Studio</legend>
              {pills([{ id: "videography", label: "AI Videography Studio" }, { id: "photography", label: "AI Product Photography Studio" }, { id: "designs", label: "Designs" }], studio, v => { setStudio(v); setOption(v === "photography" ? "2" : "logo"); })}
            </fieldset>
            {studio === "videography" ? (<>
              <fieldset className={styles.group}><legend>Production type</legend>
                {pills(VIDEO_TYPES, vtype, v => { setVtype(v); setTier(VIDEO_TYPES.find(x => x.id === v)!.tiers[0].id); })}</fieldset>
              <fieldset className={styles.group}><legend>Length</legend>
                {pills(vt.tiers, activeTier.id, setTier)}</fieldset>
              <fieldset className={styles.group}><legend>Production add-ons</legend>
                <div className={styles.pills}>
                  {!vt.popup && <button type="button" aria-pressed={complex} className={`${styles.pill} ${complex ? styles.pillOn : ""}`} onClick={() => setComplex(!complex)}>Complex product accuracy</button>}
                  <button type="button" aria-pressed={revision} className={`${styles.pill} ${revision ? styles.pillOn : ""}`} onClick={() => setRevision(!revision)}>Additional revision</button>
                  <button type="button" aria-pressed={fast} className={`${styles.pill} ${fast ? styles.pillOn : ""}`} onClick={() => setFast(!fast)}>Fast delivery</button>
                </div></fieldset>
            </>) : (
              <fieldset className={styles.group}><legend>{studio === "photography" ? "Images" : "Design type"}</legend>
                {pills(flat, activeFlat.id, setOption)}</fieldset>
            )}
          </>)}
          <fieldset className={styles.group}><legend>{plan === "combo" ? "Months" : "Quantity"}</legend>
            <div className={styles.stepper}>
              <button type="button" aria-label="Decrease" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span aria-live="polite">{qty}</span>
              <button type="button" aria-label="Increase" onClick={() => setQty(q => Math.min(10, q + 1))}>+</button>
            </div>
          </fieldset>
        </div>
        <aside className={styles.summary} data-reveal aria-live="polite">
          <p className={styles.sumLabel}>Estimated total</p>
          <p className={styles.total}><Price bdt={total} /></p>
          <p className={styles.sumMeta}>{qty} × {label}</p>
          <p className={styles.disclaimer}>Estimate only. Fixed quote within 24 hours.</p>
          <Link href={href} className={`${styles.orderBtn}`}>Order now ↗</Link>
        </aside>
      </div>
      <div className={styles.mobileBar} aria-live="polite">
        <span><Price bdt={total} /></span>
        <Link href={href} className={`${styles.orderBtn}`}>Order now</Link>
      </div>
    </section>
  );
}
