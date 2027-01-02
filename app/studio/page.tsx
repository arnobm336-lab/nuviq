import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "About the Studio",
  description: "Meet the founders of NUVIQ AI Studio — human taste, AI speed. An AI advertising studio working with brands in Bangladesh and worldwide.",
  openGraph: { images: [{ url: "/images/arnob-cofounder.webp", alt: "NUVIQ AI Studio" }] },
  alternates: { canonical: "https://nuviqaistudio.com/studio" },
};
import Link from "next/link";
import { processSteps } from "@/lib/data";

export default function StudioPage() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <p className="eyebrow" data-reveal>The studio</p>
        <h1 data-reveal style={{ marginTop: 18 }}>Human taste.<br />AI speed.</h1>
        <p data-reveal>Commercials, product films and social content — without a shoot.</p>
      </div></section>
      <section className="section" style={{ paddingTop: 20 }}><div className="wrap">
        <div className="cards">
          {[["We replace the shoot", "Pure AI gets faces, hands and brand details wrong. A full shoot gets them right but costs a crew, a location and three weeks. We run the hybrid line in between."],
          ["Consistency is locked", "Characters, locations and light are built on reference sheets before generation, so your brand looks the same in every frame and every cut."],
          ["Honest by default", "Every model, voice and music track is commercially licensed. Each delivery says what was generated, what was hand-made, and which tools were used."]].map(([t, d]) => (
            <article key={t} className="card" data-reveal><span className="chip">Principle</span><h3>{t}</h3></article>
          ))}
        </div>
        <div className="section-head" style={{ marginTop: 100 }}>
          <div><p className="eyebrow" data-reveal>Process</p><h2 data-reveal>How a film gets made</h2></div>
        </div>
        <div className="process">{processSteps.map(([n, t], i) => <div key={n} data-reveal><b>{n}</b><h3>{t}</h3>{i < processSteps.length - 1 && <span className="process-arrow" aria-hidden="true">→</span>}</div>)}</div>
        <div style={{ textAlign: "center", marginTop: 80 }}>
          <h2 data-reveal style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", marginBottom: 22 }}>Meet us on a call.</h2>
          <Link href="/contact" className="btn btn-gold" data-reveal>Book 15 minutes ↗</Link>
        </div>
      </div></section>
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="section-head"><div><p className="eyebrow" data-reveal>About us</p><h2 data-reveal>The founders</h2></div></div>
        <div className="team-grid founders-layout">
          {[
            { img: "/images/safran-founder.webp", name: "Hasibul Hasan Safran", role: "Founder",
              line: "Sets the creative direction at NUVIQ — every film starts with his eye for the frame, the light and the story a brand deserves." },
            { img: "/images/salwa-cofounder.webp", name: "Manna Salwa", role: "Co-founder",
              line: "Keeps clients and craft in sync — from first brief to final delivery, she makes sure every ad feels human, on-brand and on time." },
            { img: "/images/arnob-cofounder.webp", name: "Arnob Mallick", role: "Co-founder",
              line: "Builds the machine behind the magic — AI production, consistency systems and the technology that turns ideas into films in days." },
          ].map(m => (
            <article key={m.name} className="team-card" data-reveal>
              <div className="team-photo"><img src={m.img} alt={`${m.name}, ${m.role} of NUVIQ`} /></div>
              <h3>{m.name}</h3><p className="team-role">{m.role}</p>
              <p className="team-line">{m.line}</p>
            </article>
          ))}
        </div>
      </div></section>

    </>
  );
}

