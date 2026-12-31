import Link from "next/link";
import { Price } from "@/components/Currency";
import { services, work } from "@/lib/data";
import VisibleVideo from "@/components/VisibleVideo";

const ICONS: Record<string, string> = {
  "ai-commercial-30s": "🎬", "ai-commercial-60s": "🎥", "ai-ugc": "📱",
  "product-photoshoot": "✦", "motion-logo": "◆", "content-partner": "∞",
};

const SERVICE_IMAGES: Record<string, string> = {
  "ai-commercial-30s": "/images/service-commercial-30.webp",
  "ai-commercial-60s": "/images/service-commercial-60.webp",
  "ai-ugc": "/images/service-ugc.webp",
  "product-photoshoot": "/images/after-product.webp",
  "motion-logo": "/images/service-motion.webp",
  "content-partner": "/images/concept-showreel.webp",
  "logo-design": "/images/service-logo-design.webp",
  "banner-design": "/images/service-banner-design.webp",
  "product-design": "/images/service-product-design.webp",
  "packaging-design": "/images/service-packaging-design.webp",
  "service-creative-banner": "/images/service-creative-banner.webp",
  "popup-design": "/images/service-popup-design.webp",
  "motion-video": "/images/service-motion-video.webp",
};

const SERVICE_VIDEOS: Record<string, string> = {
  "ai-commercial-30s": "/videos/service-ai-commercial-30s.webm",
  "ai-commercial-60s": "/videos/service-ai-commercial-60s.webm",
  "ai-ugc": "/videos/service-ai-ugc-ads.webm",
  "product-photoshoot": "/videos/service-ai-product-photoshoot.webm",
  "motion-logo": "/videos/service-motion-logo-animation.webm",
  "content-partner": "/videos/service-content-partner.webm",
  "logo-design": "/videos/service-logo-design.webm",
  "banner-design": "/videos/service-banner-design-billboard.webm",
  "product-design": "/videos/service-product-design.webm",
  "packaging-design": "/videos/service-packaging-design.webm",
  "service-creative-banner": "/videos/service-service-banner-salon-phone.webm",
  "popup-design": "/videos/service-pop-up-design-corner-logo.webm",
  "motion-video": "/videos/service-motion-video-tv-room.webm",
};
export default function ServicesPage() {
  return (
    <>
      <section className="svc-hero"><div className="wrap">
        <p className="eyebrow" data-reveal>Services</p>
        <div className="before-after" data-reveal>
          <div className="ba-side ba-before">
            <span className="ba-label">Before</span>
            <img src="/images/before-product.webp" alt="Same perfume bottle before NUVIQ — plain product shot" loading="lazy" />
            <h1>SAME PRODUCT.<br /><em>NEW STORY.</em></h1>
            <p className="ba-sub">We transform ordinary product shots into cinematic stories that sell.</p>
          </div>
          <div className="ba-side ba-after">
            <span className="ba-label">After</span>
            <img src="/images/after-product.webp" alt="Same perfume bottle after NUVIQ — cinematic golden ad" loading="lazy" />
            <Link href="/contact" className="btn btn-gold ba-cta">Book a call ↗</Link>
          </div>
          <span className="ba-handle" aria-hidden="true">↔</span>
        </div>
        <p className="svc-hero-sub" data-reveal style={{ marginTop: 26 }}>Everything an ad needs. No shoot.</p>
      </div></section>

      <section className="section" style={{ paddingTop: 30 }}><div className="wrap">
        <p className="eyebrow" data-reveal>What we create</p>
        <h2 data-reveal style={{ margin: "14px 0 34px" }}>Services</h2>
        <div className="svc-grid">
          {services.map((s, i) => (
            <article key={s.slug} className="svc-tile" data-reveal>
              <div className="svc-tile-media">
                {SERVICE_VIDEOS[s.slug] ? <VisibleVideo src={SERVICE_VIDEOS[s.slug]} poster={SERVICE_IMAGES[s.slug]} /> : <img src={SERVICE_IMAGES[s.slug] ?? work[i % work.length].poster} alt={s.name} loading="lazy" />}
                <span className="svc-tile-tag">{s.tag}</span>
              </div>
              <div className="svc-tile-body">
                <span className="svc-icon">{ICONS[s.slug] ?? "✦"}</span>
                <h3>{s.name}</h3>
                <p className="svc-price">from <Price bdt={s.priceBDT} /> · {s.unit}</p>
                <Link href="/contact" className="svc-link">Get a quote ↗</Link>
              </div>
            </article>
          ))}
        </div>
      </div></section>
    </>
  );
}
