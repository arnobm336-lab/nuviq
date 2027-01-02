"use client";
import { useEffect, useRef } from "react";
import { mp4Fallback, previewUrl } from "@/lib/video";

/** Plays only while on screen; pauses when scrolled away. */
export default function VisibleVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current; if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} poster={poster} muted loop playsInline preload="none"
      controlsList="nodownload" disablePictureInPicture draggable={false} onContextMenu={e => e.preventDefault()}>
      <source src={previewUrl(src, 480)} type={src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
      {mp4Fallback(src) && <source src={previewUrl(mp4Fallback(src)!, 480)} type="video/mp4" />}
    </video>
  );
}
