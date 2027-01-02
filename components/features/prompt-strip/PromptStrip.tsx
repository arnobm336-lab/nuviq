"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PROMPTS, PROMPT_FRAMES } from "@/lib/promptStrip";
import { useInView, usePageVisible, useReducedMotion } from "@/lib/hooks";
import styles from "./prompt-strip.module.css";

export default function PromptStrip() {
  const reduced = useReducedMotion();
  const visible = usePageVisible();
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  const [text, setText] = useState(reduced ? PROMPTS[0] : "");
  const [done, setDone] = useState(reduced);
  const [idx, setIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced || !inView || !visible) return;
    const prompt = PROMPTS[idx];
    let i = 0, timer: ReturnType<typeof setTimeout>;
    setText(""); setDone(false);
    const type = () => {
      i++; setText(prompt.slice(0, i));
      if (i < prompt.length) timer = setTimeout(type, 42);
      else { setDone(true); timer = setTimeout(() => setIdx(v => (v + 1) % PROMPTS.length), 3400); }
    };
    timer = setTimeout(type, 350);
    return () => clearTimeout(timer);
  }, [idx, inView, visible, reduced]);

  return (
    <section className="section" aria-labelledby="prompt-heading"><div className="wrap">
      <p className="eyebrow" data-reveal>How an ad is born</p>
      <h2 id="prompt-heading" data-reveal style={{ margin: "16px 0 32px" }}>Brief in. <em>Film out.</em></h2>
      <div ref={ref}>
        <div className={styles.bar} aria-label={`Example brief: ${PROMPTS[idx]}`}>
          <span className="nq-mono" aria-hidden="true">{text}<i className={styles.cursor} /></span>
        </div>
        <div className={`${styles.strip} ${done ? styles.stripIn : ""}`} ref={trackRef}
          onScroll={() => { const el = trackRef.current; if (el) setActive(Math.round(el.scrollLeft / (el.clientWidth * 0.7))); }}>
          {PROMPT_FRAMES.map((src, i) => (
            <figure key={src} className={`${styles.frame} ${i === PROMPT_FRAMES.length - 1 ? styles.delivered : ""}`}
              style={{ transitionDelay: `${i * 120}ms` }}>
              <Image src={src} alt="" fill sizes="(max-width:900px) 70vw, 20vw" className={styles.img} />
              {i === PROMPT_FRAMES.length - 1 && <>
                <span className={styles.play} aria-hidden="true">▶</span>
                <span className={`${styles.duration} nq-mono`}>0:20</span>
              </>}
            </figure>
          ))}
        </div>
        <div className={styles.dots} aria-hidden="true">{PROMPT_FRAMES.map((f, i) => <span key={f} className={i === active ? styles.dotOn : ""} />)}</div>
      </div>
    </div></section>
  );
}
