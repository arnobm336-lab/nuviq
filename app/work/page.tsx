"use client";
import Link from "next/link";
import { useState } from "react";
import { VimeoCard } from "@/components/Vimeo";
import { films, reels } from "@/lib/data";
import { mp4Fallback } from "@/lib/video";
export default function WorkPage() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [hoverReel, setHoverReel] = useState("");
  const query = q.trim().toLowerCase();
  const match = (...fields: (string | undefined)[]) => !query || fields.some(f => f?.toLowerCase().includes(query));
  const shownFilms = films.filter(w => match(w.title, w.client, w.category, w.service));
  const shownReels = reels.filter(w => match(w.title, w.playerTitle, w.playerBrand));
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <p className="eyebrow" data-reveal>Our work</p>
        <h1 data-reveal style={{ marginTop: 18 }}>Made with AI.<br />Finished by humans.</h1>
        <div className={`work-search ${open ? "open" : ""}`} data-reveal>
          <button type="button" className="work-search-btn" aria-label="Search work" onClick={() => setOpen(o => !o)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg>
          </button>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by product or brand name…" aria-label="Search by product or brand name" />
          {open && q && <button type="button" className="work-search-clear" aria-label="Clear search" onClick={() => setQ("")}>×</button>}
        </div>

      </div></section>
      <section className="section" style={{ paddingTop: 20 }}><div className="wrap">
        <div className="work-grid">{shownFilms.map(w => <VimeoCard key={w.slug} item={w} />)}</div>
        {query && shownFilms.length === 0 && shownReels.length === 0 && <p className="work-search-empty">No work found for “{q}”. Try a product or brand name.</p>}

        <section className="section work-reels" style={{ paddingTop: 110, marginTop: 40 }}><div className="wrap">
          <p className="eyebrow" data-reveal>Vertical Reels</p>
          <h2 data-reveal style={{ margin: "16px 0 30px" }}>Ads for the <em>feed.</em></h2>
          <div className="reels-row reels-grid">
            {shownReels.map(w => (
              <figure key={w.slug} className="phone-wrap" data-reveal>
                <Link href={`/work/${w.slug}?ratio=9:16`} className="phone-frame phone-generic" aria-label={w.title}
                  onMouseEnter={() => setHoverReel(w.slug)} onMouseLeave={() => setHoverReel("")}
                  onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--px", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--py", `${e.clientY - r.top}px`); }}>
                  <img src={w.poster} alt={w.title} loading="lazy" draggable={false} />
                  {hoverReel === w.slug && (
                    <video autoPlay muted loop playsInline preload="none" poster={w.poster}
                      controlsList="nodownload" disablePictureInPicture draggable={false} onContextMenu={e => e.preventDefault()}>
                      <source src={w.videoUrl} type="video/webm" />
                      {mp4Fallback(w.videoUrl) && <source src={mp4Fallback(w.videoUrl)} type="video/mp4" />}
                    </video>
                  )}
                  <span className="play-bubble" aria-hidden="true">▶ Play</span>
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

