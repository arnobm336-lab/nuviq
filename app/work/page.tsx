"use client";
import { useState } from "react";
import Link from "next/link";
import { VimeoCard } from "@/components/Vimeo";
import { work, reels } from "@/lib/data";
const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const CATS = ["All", ...Array.from(new Set(work.map(w => w.category)))];
export default function WorkPage() {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const shown = work.filter(w =>
    (cat === "All" || w.category === cat) &&
    (w.title + " " + w.client + " " + w.service).toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <p className="eyebrow" data-reveal>Our work</p>
        <h1 data-reveal style={{ marginTop: 18 }}>Made with AI.<br />Finished by humans.</h1>

      </div></section>
      <section className="section" style={{ paddingTop: 20 }}><div className="wrap">
        <div className="work-search" data-reveal>
          <span>⌕</span>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name, client or service…" aria-label="Search work by name" />
          {query && <button onClick={() => setQuery("")} aria-label="Clear search">✕</button>}
        </div>
        <div className="filters">
          {CATS.map(c => <button key={c} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="work-grid" key={cat + query}>{shown.map(w => <VimeoCard key={w.title} item={w} />)}</div>
        {shown.length === 0 && <p className="work-empty">No films match “{query}”. Try another name.</p>}

        <section className="section work-reels" style={{ paddingTop: 110, marginTop: 40 }}><div className="wrap">
          <p className="eyebrow" data-reveal>Vertical Reels</p>
          <h2 data-reveal style={{ margin: "16px 0 30px" }}>Ads for the <em>feed.</em></h2>
          <div className="reels-row reels-grid">
            {reels.map(w => (
              <figure key={w.slug} className="phone-wrap" data-reveal>
                <Link href={`/work/${w.slug}?ratio=9:16`} className="phone-frame phone-generic" aria-label={w.title}>
                  <img src={w.poster} alt={w.title} loading="lazy" draggable={false} />
                  <span className="phone-play">▶</span>
                  <figcaption className="phone-caption"><b>{w.title}</b><span>{w.duration}</span></figcaption>
                </Link>
              </figure>
            ))}
          </div>
        </div></section>
        <div style={{ textAlign: "center", marginTop: 70 }}>
          <h2 data-reveal style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", marginBottom: 22 }}>Want one of these for your brand?</h2>
          <Link href="/contact" className="btn btn-gold" data-reveal>Book a call ↗</Link>
        </div>
      </div></section>
    </>
  );
}

