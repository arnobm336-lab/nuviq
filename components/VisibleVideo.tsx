"use client";
import { useEffect, useRef } from "react";

/** Plays only while on screen; pauses when scrolled away. */
export default function VisibleVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current; if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} src={src} poster={poster} muted loop playsInline preload="auto" autoPlay
      controlsList="nodownload" disablePictureInPicture draggable={false} onContextMenu={e => e.preventDefault()} />
  );
}
