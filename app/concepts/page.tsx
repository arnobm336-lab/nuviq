import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Design Concepts",
  description: "Design concept directions for NUVIQ AI Studio.",
  alternates: { canonical: "https://nuviqaistudio.com/concepts" },
};
import Link from "next/link";

const concepts = [
  {
    id: "concept-1", cls: "c1", n: "Concept 01 — Recommended", name: "Spotlight Cinema", bg: "/images/concept-spotlight.webp",
    headline: <>Ads that look<br />like a shoot.</>, copy: "Built directly from your logo: black stage, champagne spotlight, serif display type, film-strip details. Full-screen showreel hero, Three.js dust in the beam, Vimeo previews on hover.",
    tags: ["Dark cinematic", "Serif luxury", "Video-first hero", "Best brand fit"]
  },
  {
    id: "concept-2", cls: "c2", n: "Concept 02", name: "Dark Editorial", bg: "/images/concept-editorial.webp",
    headline: <>Work, presented<br />like art.</>, copy: "Charcoal-black canvas, oversized editorial headlines and gallery-style case studies lit like a studio set. Premium and calm — closer to a fashion house than a tech studio, still matched to the logo.",
    tags: ["Dark editorial", "Gallery grid", "Fashion-house feel", "Trust-building"]
  },
  {
    id: "concept-3", cls: "c3", n: "Concept 03", name: "Neon Render Lab", bg: "/images/concept-neon.webp",
    headline: <>We render<br /><em>impossible ads.</em></>, copy: "Bold grotesk type, gradient light and a lab-like energy. Loud, young and scroll-stopping — built for UGC, performance brands and social-first clients.",
    tags: ["Bold & young", "Gradient glow", "Social-first", "High energy"]
  },
  {
    id: "concept-4", cls: "c4", n: "Concept 04", name: "Brutalist Studio", bg: "/images/concept-brutalist.webp",
    headline: <>NO SHOOT.<br />NO CREW.<br />NO WAITING.</>, copy: "Raw black-and-champagne brutalism with giant type, hard grids and price-forward sections. Confident and direct — the anti-agency agency.",
    tags: ["Dark brutalist", "Price-forward", "Anti-agency", "Memorable"]
  },
  {
    id: "concept-5", cls: "c5", n: "Concept 05", name: "Immersive Showreel", bg: "/images/concept-showreel.webp",
    headline: <>Press play.<br />We&apos;ll do the rest.</>, copy: "The whole homepage is one living showreel: full-bleed Vimeo films, minimal chrome, cursor-following play button and chapter-style scrolling through the work.",
    tags: ["Full-bleed video", "Minimal UI", "Immersive scroll", "Showreel-led"]
  },
];

export default function ConceptsPage() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <p className="eyebrow" data-reveal>Design draft</p>
        <h1 data-reveal style={{ marginTop: 18 }}>Five directions<br />for NUVIQ.</h1>
        <p data-reveal>Five all-dark directions, matched to the logo. The live site is Concept 01.</p>
      </div></section>
      <section className="section" style={{ paddingTop: 20 }}><div className="wrap">
        {concepts.map(c => (
          <article key={c.id} id={c.id} className={`concept ${c.cls}`} data-reveal>
            <div className="concept-bg" style={{ backgroundImage: `url(${c.bg})` }} />
            <div className="concept-shade" />
            <div className="mini-nav"><span>NUVIQ — AI STUDIO</span></div>
            <div className="concept-inner">
              <p className="eyebrow">{c.n} · {c.name}</p>
              <h2 style={{ marginTop: 16 }}>{c.headline}</h2>

              <div className="concept-tags">{c.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
              <Link href="/contact" className="btn btn-gold">Choose {c.name} ↗</Link>
            </div>
          </article>
        ))}
      </div></section>
    </>
  );
}


