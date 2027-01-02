import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "AI Ad Agency in Bangladesh for Commercials & Product Films",
  description: "NUVIQ AI Studio is an AI advertising agency in Bangladesh making commercials, product films, UGC ads and reels for brands — human-directed, delivered in days, without a shoot.",
  openGraph: { images: [{ url: "/images/showreel-poster.webp", alt: "NUVIQ AI Studio" }] },
  alternates: { canonical: "https://nuviqaistudio.com/" },
};
import Link from "next/link";
import Image from "next/image";
import ThreeSpotlight from "@/components/ThreeSpotlight";
import { VimeoCard } from "@/components/Vimeo";
import { Price } from "@/components/Currency";
import VisibleVideo from "@/components/VisibleVideo";
import { Showreel } from "@/components/Showreel";
import Faq from "@/components/Faq";
import Testimonials from "@/components/Testimonials";
import ViewfinderHero from "@/components/features/viewfinder-hero/ViewfinderHero";
import BeforeAfter from "@/components/features/before-after/BeforeAfter";
import BentoServices from "@/components/features/bento-services/BentoServices";
import PromptStrip from "@/components/features/prompt-strip/PromptStrip";
import PinnedProcess from "@/components/features/pinned-process/PinnedProcess";
import ReelsCarousel from "@/components/features/reels-carousel/ReelsCarousel";
import CaseStack from "@/components/features/case-stack/CaseStack";
import { features } from "@/config/features";
import { services, work, processSteps, showreel, slideImages, reels, films } from "@/lib/data";
const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function Home() {
  return (
    <>
      <section className="video-first">
        <Showreel videoUrl={showreel.videoUrl} poster={showreel.poster} control="both" />
        {features.viewfinderHero && <ViewfinderHero />}
        <div className="scroll-hint">Scroll</div>
      </section>

      <section className="hero hero-after-video">
        <div className="hero-shade" />
        <ThreeSpotlight />
        <div className="scroll-hint">Scroll</div>
        <div className="hero-inner">
          <p className="eyebrow" data-reveal>NUVIQ AI Studio — AI Advertising Agency</p>
          <h1 style={{ marginTop: 22 }}>
            <span className="hero-line"><span>AI ads that look</span></span> {" "}
            <span className="hero-line"><span>like a <em>shoot.</em></span></span> {" "}
            <span className="hero-line"><span>Without one.</span></span>
          </h1>
          <div className="hero-sub">
            <p data-reveal>AI commercials, product films &amp; UGC — directed by humans, delivered in days.</p>
            <div className="hero-ctas" data-reveal>
              <Link href="/contact" className="btn btn-gold">Start a project ↗</Link>
              <Link href="/work" className="btn btn-ghost">▶ Watch the work</Link>
            </div>
          </div>
          <div className="hero-stats" data-reveal>
            <div><b>3×</b><span>more ads</span></div>
            <div><b>5 days</b><span>first cut</span></div>
            <div><b>70%</b><span>saved vs shoot</span></div>
            <div><b>2</b><span>revision rounds</span></div>
          </div>
          <p className="hero-stats-note">*Based on typical shoot costs in Bangladesh.</p>
        </div>
      </section>

      <div className="marquee" aria-hidden="true"><div className="marquee-track">
        {[0, 1].map(n => (
          <span key={n} className="marquee-set">
            {["AI Commercials", "Product Films", "UGC Ads", "Brand Models", "Voice & Dubbing", "Motion Design", "Social Content"].map(t => (
              <span key={t} className="marquee-item">{t}<i>✦</i></span>
            ))}
          </span>
        ))}
      </div></div>

      <section className="trusted"><div className="wrap">
        <p data-reveal>Brands that stopped booking shoots</p>
        <div className="brand-marquee dual-marquee" data-reveal>
          {[
            {
              dir: "brand-ltr", items: [
                ["a-to-z-service", "A to Z Service"], ["deer-furniture", "DEER Furniture"],
                ["green-architect", "Green Architect"], ["griho-sheba", "Griho Sheba A To Z"],
                ["lalbagh-chemical", "Lalbagh Chemical"], ["lihan-electrical", "Lihan Electrical Appliances"],
                ["physiotherapy-seba", "Physiotherapy Seba"],
              ]
            },
            {
              dir: "brand-rtl", items: [
                ["sk-construction", "SK Construction Admixture"], ["tancoffee", "TanCoffee"],
                ["the-scented-wash", "The Scented Wash"], ["white-property", "White Property"],
                ["zidan-enterprise", "Zidan Enterprise"], ["rupsha", "Rupsha"], ["shahi-darbar", "Shahi Darbar"],
              ]
            },
          ].map(row => (
            <div className={`brand-row ${row.dir}`} key={row.dir}>
              <div className="brand-track">
                {[0, 1].map(copy => (
                  <div className="brand-set" key={copy} aria-hidden={copy === 1}>
                    {row.items.map(([slug, name]) => (
                      <span key={slug} className="trusted-logo"><img src={`/images/brands/${slug}.webp`} alt={name} loading="lazy" /></span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="brand-stats" data-reveal>
          <span><b>14+</b> brands</span><span><b>2–5 days</b> delivery</span>
        </div>
      </div></section>

      <section className="section spotlight-product"><div className="wrap spotlight-grid">
        <div className="spotlight-copy">
          <p className="eyebrow" data-reveal>AI Product Film</p>
          <h2 data-reveal>Commercials crafted<br />for brands that<br />demand more</h2>
          <Link href="/services" className="btn btn-gold" data-reveal>Order now ↗</Link>
        </div>
        <div className="spotlight-frame" data-reveal>
          <Showreel videoUrl="https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/spotlight-film.webm" poster="/images/spotlight-poster.webp" control="volume" badgeClassName="spotlight-sound-badge" />
          <span className="spotlight-beam" aria-hidden="true" />
        </div>
      </div></section>

      <div className="poster-strip" aria-hidden="true"><div className="poster-track">
        {[0, 1].map(n => <span key={n} className="poster-set">{slideImages.map((src, i) => <img key={src + i + n} src={src} alt="" loading="lazy" draggable={false} />)}</span>)}
      </div></div>
      <section className="section"><div className="wrap">
        <div className="section-head">
          <div><p className="eyebrow" data-reveal>Popular works</p><h2 data-reveal>Most viewed films</h2></div>
          <p data-reveal><Link href="/work" style={{ color: "var(--gold)", fontWeight: 700 }}>See all work ↗</Link></p>
        </div>
        <div className="work-grid">{["film-06", "film-04", "film-07", "spotlight-film"].map(slug => films.find(f => f.slug === slug)!).map(w => <VimeoCard key={w.slug} item={w} autoplay />)}</div>
      </div></section>

      {features.beforeAfter && <BeforeAfter />}
      {features.promptStrip && <PromptStrip />}

      {features.reelsCarousel ? <ReelsCarousel /> : (
      <section className="section reels-section"><div className="wrap">
        <div className="section-head"><div><p className="eyebrow" data-reveal>Social first</p><h2 data-reveal>Ads for<br />the feed.</h2></div></div>
        <div className="reels-row">
          {[reels[1], reels[0], reels[2]].map((w, i) => {
            const phones = [
              { cls: "phone-pixel", name: "Google Pixel" },
              { cls: "phone-iphone", name: "iPhone" },
              { cls: "phone-galaxy", name: "Galaxy" },
            ];
            const ph = phones[i % phones.length];
            return (
              <div key={w.title} className="phone-wrap" data-reveal>
                <Link href={`/work/${w.slug}?ratio=9:16`} className={`phone-frame ${ph.cls}`} aria-label={`${w.title} on ${ph.name}`}>
                  <VisibleVideo src={w.videoUrl} poster={w.poster} />
                  <span className="phone-notch" aria-hidden="true" />
                  <span className="phone-cam" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </div></section>
      )}
      {features.caseStack && <CaseStack />}
      {features.bentoServices && <BentoServices />}

      <section className="section compare-section" style={{ paddingTop: 0 }}><div className="wrap">
        <p className="eyebrow" data-reveal>What we make</p>
        <h2 className="compare-title" data-reveal>A full content team,<br /><em>without the shoot.</em></h2>
        <p className="compare-sub" data-reveal>Every month: commercials, statics and strategy — planned, produced and delivered for your brand.</p>
        <div className="compare-card" data-reveal>
          <div className="compare-row compare-head"><span></span><span>Traditional shoot</span><span className="compare-nuviq">Nuviq Ai Studio</span></div>
          {[
            ["Getting started", "Studio, crew, models, schedule", "Send your product photos"],
            ["Delivery", "2–4 weeks", "First cut in days"],
            ["Revisions", "Reshoot, extra cost", "2 rounds included"],
            ["Monthly content", "One shoot, few assets", "Videos + statics, every month"],
            ["Cost", "Shoot budget every time", "One monthly partner plan"],
          ].map(([a, b, c], ri) => (
            <div key={a} className="compare-row" data-reveal data-delay={String(ri * 0.06)}><b>{a}</b><span>{b}</span><span className="compare-nuviq">✓ {c}</span></div>
          ))}
        </div>
        <div className="compare-mobile" data-reveal>
          <h3 className="compare-mcell compare-mhead compare-mcell-trad">Traditional shoot</h3>
          <h3 className="compare-mcell compare-mhead compare-mcell-nuviq">Nuviq Ai Studio</h3>
          <p className="compare-mcell compare-mcell-trad">Studio, crew, models, schedule</p><p className="compare-mcell compare-mcell-nuviq">✓ Send your product photos</p>
          <p className="compare-mcell compare-mcell-trad">2–4 weeks</p><p className="compare-mcell compare-mcell-nuviq">✓ First cut in days</p>
          <p className="compare-mcell compare-mcell-trad">Reshoot, extra cost</p><p className="compare-mcell compare-mcell-nuviq">✓ 2 rounds included</p>
          <p className="compare-mcell compare-mcell-trad">One shoot, few assets</p><p className="compare-mcell compare-mcell-nuviq">✓ Videos + statics, every month</p>
          <p className="compare-mcell compare-mcell-trad">Shoot budget every time</p><p className="compare-mcell compare-mcell-nuviq">✓ One monthly partner plan</p>
        </div>
        <div className="compare-foot" data-reveal>
          <p>Same product. New story. Every month.</p>
          <Link href="/contact" className="btn compare-btn">Start with a call</Link>
        </div>
      </div></section>

{features.pinnedProcess ? <PinnedProcess /> : (
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="section-head">
          <div><p className="eyebrow" data-reveal>How it works</p><h2 data-reveal>The Workflow</h2></div>

        </div>
        <div className="process">
          {processSteps.map(([n, t], i) => <div key={n} data-reveal><b>{n}</b><h3>{t}</h3>{i < processSteps.length - 1 && <span className="process-arrow" aria-hidden="true">→</span>}</div>)}
        </div>
      </div></section>
      )}

      <Testimonials />
      <Faq />

      <section className="cta"><div className="wrap">
        {/* <Image src="/images/nuviq-logo.webp" alt="NUVIQ AI Studio" width={600} height={400} className="cta-logo " data-reveal /> */}
        <p className="eyebrow" data-reveal>Have a product? A launch? A deadline?</p>
        <h2 data-reveal style={{ marginTop: 20 }}>Let&apos;s make your<br /><em>next ad.</em></h2>
        <p data-reveal>One photo. 15 minutes. Fixed quote in 24 hours.</p>
        <Link href="/contact" className="btn btn-gold" data-reveal>Book a free call ↗</Link>
      </div></section>
    </>
  );
}
