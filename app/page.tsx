import Link from "next/link";
import Image from "next/image";
import ThreeSpotlight from "@/components/ThreeSpotlight";
import { VimeoCard } from "@/components/Vimeo";
import { Price } from "@/components/Currency";
import { Showreel } from "@/components/Showreel";
import Faq from "@/components/Faq";
import { services, work, processSteps, showreel, slideImages, reels, films } from "@/lib/data";
const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function Home() {
  return (
    <>
      <section className="video-first">
        <Showreel videoUrl={showreel.videoUrl} poster={showreel.poster} control="both" />
        <div className="scroll-hint">Scroll</div>
      </section>

      <section className="hero hero-after-video">
        <div className="hero-shade" />
        <ThreeSpotlight />
        <div className="scroll-hint">Scroll</div>
        <div className="hero-inner">
          <p className="eyebrow" data-reveal>NUVIQ AI Studio — AI Advertising Agency</p>
          <h1 style={{ marginTop: 22 }}>
            <span className="hero-line"><span>Ads that look</span></span>
            <span className="hero-line"><span>like a <em>shoot.</em></span></span>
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
          <Showreel videoUrl="/videos/spotlight-film.webm" control="volume" badgeClassName="spotlight-sound-badge" />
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
                  <video src={w.videoUrl} poster={w.poster} autoPlay muted loop playsInline preload="metadata"
                    controlsList="nodownload" disablePictureInPicture draggable={false} />
                  <span className="phone-notch" aria-hidden="true" />
                  <span className="phone-cam" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </div></section>

      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="section-head">
          <div><p className="eyebrow" data-reveal>What we make</p><h2 data-reveal>What we make</h2></div>

        </div>
        <div className="matrix-wrap" data-reveal>
          <table className="pricing-matrix">
            <thead>
              <tr>
                <th className="matrix-corner">Per month</th>
                <th><span className="matrix-plan">Essential</span><span className="matrix-price">BDT 32,000</span></th>
                <th className="matrix-featured"><span className="matrix-badge">Most Popular</span><span className="matrix-plan">Studio Pro</span><span className="matrix-price">BDT 60,000</span></th>
                <th><span className="matrix-plan">Scale</span><span className="matrix-price">BDT 110,000</span></th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Videos per month", "4 videos", "8 videos", "16 videos"],
                ["Statics per month", "8 statics", "16 statics", "30 statics"],
                ["Revision rounds", "2 rounds", "2 rounds", "3 rounds"],
                ["Turnaround", "3 day turnaround", "First cut in 5 days", "3 day turnaround"],
                ["Strategy calls", "Monthly strategy call", "Two calls a month", "Weekly call"],
              ].map(([feature, a, b, c]) => (
                <tr key={feature}>
                  <td className="matrix-feature">{feature}</td>
                  <td>{a}</td>
                  <td className="matrix-featured">{b}</td>
                  <td>{c}</td>
                </tr>
              ))}
              <tr className="matrix-cta-row">
                <td />
                <td><Link href="/#contact" className="btn btn-ghost">Start with a call ↗</Link></td>
                <td className="matrix-featured"><Link href="/#contact" className="btn btn-gold">Start with a call ↗</Link></td>
                <td><Link href="/#contact" className="btn btn-ghost">Start with a call ↗</Link></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mobile-svc-pricing mobile-plan-cards">
          {[
            { price: "BDT 32,000", cta: "btn-ghost", features: ["4 videos per month", "8 statics per month", "2 revision rounds", "3 day turnaround", "Monthly strategy call"] },
            { price: "BDT 60,000", cta: "btn-gold", chip: "Most popular", features: ["8 videos per month", "16 statics per month", "2 revision rounds", "First cut in 5 days", "Two calls a month"] },
            { price: "BDT 110,000", cta: "btn-ghost", features: ["16 videos per month", "30 statics per month", "3 revision rounds", "3 day turnaround", "Weekly call"] },
          ].map(plan => (
            <article key={plan.price} className={`card ${plan.cta === "btn-gold" ? "featured" : ""}`}>
              {plan.chip && <span className="chip">{plan.chip}</span>}
              <div className="big-price">{plan.price}</div><p className="per">/month</p>
              <Link href="/contact" className={`btn ${plan.cta}`} style={{ marginTop: 24 }}>Start with a call ↗</Link>
              <ul className="plan-features">{plan.features.map(f => <li key={f}>✓ {f}</li>)}</ul>
            </article>
          ))}
        </div>
      </div></section>

      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="section-head">
          <div><p className="eyebrow" data-reveal>How it works</p><h2 data-reveal>How it works</h2></div>

        </div>
        <div className="process">
          {processSteps.map(([n, t], i) => <div key={n} data-reveal><b>{n}</b><h3>{t}</h3>{i < processSteps.length - 1 && <span className="process-arrow" aria-hidden="true">→</span>}</div>)}
        </div>
      </div></section>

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
