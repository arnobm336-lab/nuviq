"use client";
import { useEffect, useRef } from "react";
import { mp4Fallback } from "@/lib/video";

/** Plays only while on screen; pauses when scrolled away. */
export default function VisibleVideo({ src, poster, centerOnly }: { src: string; poster?: string; centerOnly?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current; if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && (!centerOnly || e.intersectionRatio > 0.6)) v.play().catch(() => {}); else v.pause();
    }, { threshold: [0.1, 0.6] });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} poster={poster} muted loop playsInline preload="none"
      controlsList="nodownload" disablePictureInPicture draggable={false} onContextMenu={e => e.preventDefault()}>
      <source src={src} type={src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
      {mp4Fallback(src) && <source src={mp4Fallback(src)} type="video/mp4" />}
    </video>
  );
}
