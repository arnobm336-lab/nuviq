"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { beforeAfterPairs } from "@/lib/beforeAfter";
import { useInView, useReducedMotion } from "@/lib/hooks";
import styles from "./before-after.module.css";

export default function BeforeAfter() {
  const [tab, setTab] = useState(0);
  const [pos, setPos] = useState(50);
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 });
  const reduced = useReducedMotion();
  const swept = useRef(false);
  const pair = beforeAfterPairs[tab];

  useEffect(() => {
    if (!inView || reduced || swept.current) return;
    swept.current = true;
    const start = performance.now(); let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 1600);
      setPos(k < 0.5 ? k * 200 : 100 - (k - 0.5) * 100);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced]);

  const fromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
  };
  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 20 : 5;
    if (e.key === "ArrowLeft") { setPos(p => Math.max(0, p - step)); e.preventDefault(); }
    if (e.key === "ArrowRight") { setPos(p => Math.min(100, p + step)); e.preventDefault(); }
    if (e.key === "Home") setPos(0);
    if (e.key === "End") setPos(100);
  };

  return (
    <section className="section" aria-labelledby="before-after-heading"><div className="wrap">
      <p className="eyebrow" data-reveal>One photo. One ad.</p>
      <h2 id="before-after-heading" data-reveal style={{ margin: "16px 0 28px" }}>From product photo to <em>finished ad.</em></h2>
      <div className={styles.tabs} role="tablist" aria-label="Before and after examples">
        {beforeAfterPairs.map((p, i) => (
          <button key={p.id} role="tab" aria-selected={tab === i} className={`${styles.tab} ${tab === i ? styles.tabOn : ""}`}
            onClick={() => { setTab(i); setPos(50); }}>{p.label}</button>
        ))}
      </div>
      <div ref={ref} className={styles.frame} role="slider" tabIndex={0}
        aria-label="Reveal before and after" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
        onKeyDown={onKey}
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e); }}
        onPointerMove={e => { if (e.buttons) fromPointer(e); }}>
        <Image src={pair.after} alt={pair.alt} fill sizes="(max-width:900px) 100vw, 1200px" className={styles.img} />
        <div className={styles.beforeWrap} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={pair.before} alt="" fill sizes="(max-width:900px) 100vw, 1200px" className={styles.img} />
        </div>
        <span className={`${styles.chip} ${styles.chipL}`}>Your photo</span>
        <span className={`${styles.chip} ${styles.chipR}`}>Nuviq ad frame</span>
        <span className={styles.handle} style={{ left: `${pos}%` }} aria-hidden="true"><i>⇔</i></span>
      </div>
    </div></section>
  );
}
