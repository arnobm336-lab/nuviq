"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/lib/data";
import { useReducedMotion } from "@/lib/hooks";
import styles from "./pinned.module.css";

const IMAGES = ["/images/slide-1.webp", "/images/slide-2.webp", "/images/slide-3.webp", "/images/slide-4.webp", "/images/slide-5.webp"];

export default function PinnedProcess() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current; if (!el) return;
        const r = el.getBoundingClientRect();
        const total = el.offsetHeight - innerHeight;
        const k = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
        setProgress(k);
        setActive(Math.min(processSteps.length - 1, Math.floor(k * processSteps.length)));
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, [reduced]);

  if (reduced) return (
    <section className="section"><div className="wrap">
      <p className="eyebrow">How it works</p><h2 style={{ margin: "16px 0 30px" }}>The Workflow</h2>
      <ol className={styles.staticList}>{processSteps.map(([n, t, d]) => <li key={n}><b>{n} · {t}</b><p>{d}</p></li>)}</ol>
    </div></section>
  );

  return (
    <section aria-labelledby="process-heading">
      <div ref={ref} className={styles.tall}><div className={styles.sticky}><div className="wrap">
        <p className="eyebrow">How it works</p>
        <h2 id="process-heading" style={{ margin: "14px 0 26px" }}>The Workflow</h2>
        <div className={styles.slate} aria-hidden="true">
          <span className="nq-mono">TAKE {String(active + 1).padStart(2, "0")} / 05</span>
          <span className={styles.bar}><i style={{ transform: `scaleX(${progress})` }} /></span>
        </div>
        <div className={styles.cols}>
          <div>
            {processSteps.map(([n, t, d], i) => (
              <article key={n} className={`${styles.step} ${i === active ? styles.stepOn : ""}`} aria-hidden={i !== active}>
                <b className="nq-mono">{n}</b><h3>{t}</h3><p>{d}</p>
              </article>
            ))}
          </div>
          <div className={styles.frame} aria-hidden="true">
            {IMAGES.map((src, i) => (
              <Image key={src} src={src} alt="" fill sizes="(max-width:1024px) 100vw, 50vw"
                className={`${styles.img} ${i === active ? styles.imgOn : ""}`} />
            ))}
          </div>
        </div>
      </div></div></div>
      <div className={styles.timeline}><div className="wrap">
        <p className="eyebrow">How it works</p><h2 style={{ margin: "14px 0 26px" }}>The Workflow</h2>
        <ol className={styles.tlList}>
          <span className={styles.tlFill} style={{ transform: `scaleY(${progress})` }} aria-hidden="true" />
          {processSteps.map(([n, t, d]) => <li key={n}><b className="nq-mono">{n}</b><h3>{t}</h3><p>{d}</p></li>)}
        </ol>
      </div></div>
    </section>
  );
}
