"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { reels } from "@/lib/data";
import { mp4Fallback } from "@/lib/video";
import { useReducedMotion } from "@/lib/hooks";
import styles from "./reels.module.css";

export default function ReelsCarousel() {
  const items = reels.slice(0, 7);
  const [center, setCenter] = useState(1);
  const [open, setOpen] = useState<number | null>(null);
  const [muted, setMuted] = useState(true);
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open === null) return;
    modalRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const move = (dir: number) => setCenter(c => Math.min(items.length - 1, Math.max(0, c + dir)));

  return (
    <section className="section reels-section" aria-labelledby="reels-heading"><div className="wrap">
      <div className="section-head"><div><p className="eyebrow" data-reveal>Social first</p><h2 id="reels-heading" data-reveal>Ads for<br />the feed.</h2></div></div>
      <div className={styles.stage} ref={trackRef} tabIndex={0} role="region" aria-label="Reels carousel"
        onKeyDown={e => { if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); }}
        onScroll={() => { const el = trackRef.current; if (el && innerWidth < 1024) setCenter(Math.round(el.scrollLeft / (el.clientWidth * 0.72))); }}>
        {items.map((w, i) => {
          const off = i - center;
          const style = reduced ? undefined : {
            transform: `perspective(1100px) rotateY(${off === 0 ? 0 : off < 0 ? 12 : -12}deg) scale(${off === 0 ? 1 : 0.85})`,
            opacity: Math.abs(off) > 2 ? 0.35 : 1,
          } as React.CSSProperties;
          return (
            <button key={w.slug} type="button" className={styles.phone} style={style}
              aria-label={`Play ${w.playerTitle ?? w.title}`}
              onClick={() => { if (i === center) setOpen(i); else setCenter(i); }}>
              {i === center
                ? <video autoPlay muted loop playsInline preload="none" poster={w.poster} className={styles.media}
                    controlsList="nodownload" disablePictureInPicture draggable={false} onContextMenu={e => e.preventDefault()}>
                    <source src={w.videoUrl} type="video/webm" />
                    {mp4Fallback(w.videoUrl) && <source src={mp4Fallback(w.videoUrl)} type="video/mp4" />}
                  </video>
                : <Image src={w.poster} alt="" fill sizes="320px" className={styles.media} />}
              <span className={styles.notch} aria-hidden="true" />
              <span className={styles.caption}>{w.playerTitle ?? w.title}</span>
            </button>
          );
        })}
      </div>
      <div className={styles.arrows}>
        <button type="button" aria-label="Previous reel" onClick={() => move(-1)}>←</button>
        <button type="button" aria-label="Next reel" onClick={() => move(1)}>→</button>
      </div>
      {open !== null && (
        <div className={styles.modal} role="dialog" aria-modal="true" aria-label={items[open].playerTitle ?? items[open].title}
          ref={modalRef} tabIndex={-1} onClick={() => setOpen(null)}>
          <video autoPlay muted={muted} loop playsInline controls poster={items[open].poster} className={styles.modalVideo}
            onClick={e => e.stopPropagation()} controlsList="nodownload" disablePictureInPicture>
            <source src={items[open].videoUrl} type="video/webm" />
            {mp4Fallback(items[open].videoUrl) && <source src={mp4Fallback(items[open].videoUrl)} type="video/mp4" />}
          </video>
          <button type="button" className={styles.muteBtn} aria-label={muted ? "Unmute video" : "Mute video"}
            onClick={e => { e.stopPropagation(); setMuted(!muted); }}>{muted ? "🔇" : "🔊"}</button>
          <button type="button" className={styles.closeBtn} aria-label="Close player" onClick={() => setOpen(null)}>✕</button>
        </div>
      )}
    </div></section>
  );
}
