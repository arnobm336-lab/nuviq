"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/data";
import { Price } from "@/components/Currency";
import { mp4Fallback } from "@/lib/video";
import styles from "./bento.module.css";

const CLOUD = "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/";
const TILES = [
  { id: "ai-commercial-30s", title: "AI Commercials", copy: "Cinematic product commercials that look like a shoot.", poster: "/images/service-commercial-30.webp", video: CLOUD + "service-ai-commercial-30s.webm", large: true },
  { id: "ai-ugc", title: "UGC Ads", copy: "Creator-style ads made for the feed.", poster: "/images/service-ugc.webp", video: CLOUD + "service-ai-ugc-ads.webm" },
  { id: "product-photoshoot", title: "Product Films", copy: "Your product, staged like a campaign.", poster: "/images/after-product.webp", video: CLOUD + "service-ai-product-photoshoot.webm" },
  { id: "content-partner", title: "Brand Models", copy: "Consistent AI models across every campaign.", poster: "/images/concept-showreel.webp", video: CLOUD + "service-content-partner.webm" },
  { id: "motion-video", title: "Voice & Dubbing", copy: "Bangla and English voice for every ad.", poster: "/images/service-motion-video.webp", video: CLOUD + "service-motion-video-tv-room.webm" },
  { id: "motion-logo", title: "Motion Design", copy: "Logo and motion graphics that move brands.", poster: "/images/service-motion.webp", video: CLOUD + "service-motion-logo-animation.webm" },
];

export default function BentoServices() {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <section className="section" aria-labelledby="bento-heading"><div className="wrap">
      <p className="eyebrow" data-reveal>Services</p>
      <h2 id="bento-heading" data-reveal style={{ margin: "16px 0 36px" }}>What we <em>make.</em></h2>
      <div className={styles.grid}>
        {TILES.map((t, i) => {
          const svc = services.find(s => s.slug === t.id);
          return (
            <Link key={t.id} href={`/services#${t.id}`} className={`${styles.tile} ${t.large ? styles.large : ""}`}
              data-reveal data-delay={String(i * 0.06)}
              onMouseEnter={() => setPlaying(t.id)} onMouseLeave={() => setPlaying(null)}
              onTouchStart={() => setPlaying(t.id)}>
              <Image src={t.poster} alt="" fill sizes="(max-width:900px) 100vw, 50vw" className={styles.poster} />
              {playing === t.id && (
                <video autoPlay muted loop playsInline preload="none" poster={t.poster} className={styles.video}
                  controlsList="nodownload" disablePictureInPicture draggable={false} onContextMenu={e => e.preventDefault()}>
                  <source src={t.video} type="video/webm" />
                  {mp4Fallback(t.video) && <source src={mp4Fallback(t.video)} type="video/mp4" />}
                </video>
              )}
              <span className={styles.shade} aria-hidden="true" />
              <span className={styles.body}>
                <b>{t.title}</b>
                <span>{t.copy}</span>
                {svc && <small>From <Price bdt={svc.priceBDT} /></small>}
              </span>
            </Link>
          );
        })}
      </div>
    </div></section>
  );
}
