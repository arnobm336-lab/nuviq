"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { films } from "@/lib/data";
import styles from "./case-stack.module.css";

export default function CaseStack() {
  const ref = useRef<HTMLDivElement>(null);
  const items = films.slice(0, 4);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const cards = ref.current?.querySelectorAll<HTMLElement>("[data-case]");
        cards?.forEach((card, i) => {
          const next = cards[i + 1]; if (!next) return;
          const k = Math.min(1, Math.max(0, (innerHeight - next.getBoundingClientRect().top) / innerHeight));
          card.style.transform = `scale(${1 - 0.06 * k})`;
          card.style.opacity = String(1 - 0.25 * k);
        });
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); };
  }, []);
  return (
    <section className="section" aria-labelledby="case-heading"><div className="wrap">
      <p className="eyebrow" data-reveal>Case studies</p>
      <h2 id="case-heading" data-reveal style={{ margin: "16px 0 36px" }}>Selected <em>work.</em></h2>
      <div ref={ref} className={styles.stack}>
        {items.map((f, i) => (
          <article key={f.slug} data-case className={styles.card} style={{ top: `${96 + i * 18}px` }}>
            <div className={styles.media}>
              <Image src={f.poster} alt={f.title} fill sizes="(max-width:1024px) 100vw, 55vw" className={styles.img} />
            </div>
            <div className={styles.body}>
              <p className={styles.brand}>{f.client}</p>
              <h3>{f.title}</h3>
              <p className={styles.chips}><span>{f.category}</span><span>{f.duration}</span></p>
              <Link href={`/work/${f.slug}`} className="btn btn-ghost">View film ↗</Link>
            </div>
          </article>
        ))}
      </div>
    </div></section>
  );
}
