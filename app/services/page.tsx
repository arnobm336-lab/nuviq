import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "AI Commercials, Product Films & UGC Ads",
  description: "AI commercials, TVCs, OVCs, pop-up ads, UGC, product photography, logo, banner and packaging design — every service an ad needs, without a shoot.",
  openGraph: { images: [{ url: "/images/services-hero.webp", alt: "NUVIQ AI Studio" }] },
  alternates: { canonical: "https://nuviqaistudio.com/services" },
};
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
  "ai-commercial-30s": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-ai-commercial-30s.webm",
  "ai-commercial-60s": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-ai-commercial-60s.webm",
  "ai-ugc": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-ai-ugc-ads.webm",
  "product-photoshoot": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-ai-product-photoshoot.webm",
  "motion-logo": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-motion-logo-animation.webm",
  "content-partner": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-content-partner.webm",
  "logo-design": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-logo-design.webm",
  "banner-design": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-banner-design-billboard.webm",
  "product-design": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-product-design.webm",
  "packaging-design": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-packaging-design.webm",
  "service-creative-banner": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-service-banner-salon-phone.webm",
  "popup-design": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-pop-up-design-corner-logo.webm",
  "motion-video": "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/service-motion-video-tv-room.webm",
};
export default function ServicesPage() {
  return (
    <>
      <section className="svc-hero"><div className="wrap">
        <p className="eyebrow" data-reveal>Services</p>
        <div className="svc-hero-img" data-reveal>
          <img src="/images/services-hero.webp" alt="Same product, new story — before and after NUVIQ" draggable={false} />
        </div>
        <h1 data-reveal style={{ marginTop: 26 }}>AI advertising services</h1>
        <p className="svc-hero-sub" data-reveal>Everything an ad needs. No shoot.</p>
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
