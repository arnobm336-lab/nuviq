"use client";
import Link from "next/link";
import { VimeoCard } from "@/components/Vimeo";
import { films, reels } from "@/lib/data";
export default function WorkPage() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <p className="eyebrow" data-reveal>Our work</p>
        <h1 data-reveal style={{ marginTop: 18 }}>Made with AI.<br />Finished by humans.</h1>

      </div></section>
      <section className="section" style={{ paddingTop: 20 }}><div className="wrap">
        <div className="work-grid">{films.map(w => <VimeoCard key={w.slug} item={w} />)}</div>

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

