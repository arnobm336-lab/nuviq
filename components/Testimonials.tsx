"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { testimonials } from "@/lib/testimonials";

const initials = (name: string) => name.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase() || "N";

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const onScroll = () => {
    const el = trackRef.current; if (!el) return;
    const card = el.querySelector<HTMLElement>(".t-card");
    if (card) setActive(Math.round(el.scrollLeft / (card.offsetWidth + 20)));
  };
  return (
    <section className="section testimonials" aria-labelledby="testimonials-heading"><div className="wrap">
      <p className="eyebrow" data-reveal>Client love</p>
      <h2 id="testimonials-heading" data-reveal style={{ margin: "16px 0 40px" }}>Brands that stopped <em>booking shoots.</em></h2>
      <div className="t-grid" ref={trackRef} onScroll={onScroll} tabIndex={0} aria-label="Client testimonials">
        {testimonials.map((t, i) => (
          <figure key={t.id} data-spot className={`t-card ${i === 1 ? "t-featured" : ""}`} data-reveal data-delay={String(i * 0.06)}
            onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
              e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); }}>
            <span className="t-quote" aria-hidden="true">&ldquo;</span>
            <span className="t-stars" aria-hidden="true">{[0,1,2,3,4].map(n => <span key={n} style={{ animationDelay: `${n * 90}ms` }}>★</span>)}</span>
            <span className="sr-only">Rated 5 out of 5</span>
            <blockquote className="t-text">{t.quote}</blockquote>
            <figcaption className="t-foot">
              {t.avatar
                ? <Image src={t.avatar} alt={`Photo of ${t.name}`} width={48} height={48} className="t-avatar" />
                : <span className="t-avatar t-initials" aria-hidden="true">{initials(t.name)}</span>}
              <span className="t-who"><b>{t.name}</b><small>{t.role} · {t.brand}</small></span>
              <span className="t-chip">{t.result}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="t-dots" aria-hidden="true">{testimonials.map((t, i) => <span key={t.id} className={i === active ? "on" : ""} />)}</div>
    </div></section>
  );
}
