"use client";
import { useEffect, useRef, useState } from "react";
import { parseVideo, previewEmbed, mp4Fallback, previewUrl } from "@/lib/video";
import Link from "next/link";

export type WorkItem = {
  title: string; client: string; category: string; duration: string;
  ratio?: string;
  videoUrl?: string;
  vimeoId?: string;
  poster: string; service: string;
  slug?: string;
};

export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function VimeoCard({ item, large, autoplay }: { item: WorkItem; large?: boolean; autoplay?: boolean }) {
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const cardRef = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = cardRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const src = parseVideo(item.videoUrl) ?? parseVideo(item.vimeoId);
  return (
    <>
      <Link ref={cardRef} href={`/work/${item.slug ?? slugify(item.title)}`} className={`work-card ${large ? "work-large" : ""}`}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} data-reveal
        onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--px", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--py", `${e.clientY - r.top}px`); }}>
        <div className="work-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.poster} alt={item.title} loading="lazy" />
          {((autoplay && visible) || hover) && src && (src.kind === "file" ? (
            <video autoPlay muted loop playsInline preload="none" controlsList="nodownload" disablePictureInPicture draggable={false} onContextMenu={e => e.preventDefault()}><source src={previewUrl(src.url)} type={src.url.endsWith(".webm") ? "video/webm" : "video/mp4"} />{mp4Fallback(src.url) && <source src={previewUrl(mp4Fallback(src.url)!)} type="video/mp4" />}</video>
          ) : (
            <iframe title={`${item.title} preview`} src={previewEmbed(src) ?? undefined}
              allow="autoplay; fullscreen" loading="lazy" />
          ))}
          <span className="play-bubble" aria-hidden="true">▶ Play</span>
          <span className="duration">{item.duration}</span>
        </div>
        <div className="work-meta">
          <div><h3>{item.title}</h3><p>{item.client} · {item.service}</p></div>
          <span className="chip">{item.category}</span>
        </div>
      </Link>

    </>
  );
}
