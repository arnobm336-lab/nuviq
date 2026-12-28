"use client";
import { useEffect, useRef, useState } from "react";
import { parseVideo, playerEmbed } from "@/lib/video";

/**
 * Autoplay-muted video with NO media controls — only a sound on/off badge.
 * Sound is off by default; clicking the badge turns it on, clicking again mutes.
 * `label` prefixes the badge text (hero: "Showreel — ", spotlight: "").
 */
export function Showreel({ videoUrl, poster, label = "Showreel — ", badgeClassName = "" }:
  { videoUrl: string; poster?: string; label?: string; badgeClassName?: string }) {
  const src = parseVideo(videoUrl);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const v = videoRef.current; if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const v = videoRef.current;
    if (v) {
      v.muted = soundOn; // currently on -> mute; currently off -> unmute
      if (!soundOn) { v.volume = 1; v.play().catch(() => {}); }
      setSoundOn(!soundOn);
    } else {
      setSoundOn(!soundOn); // iframe: re-render embed with/without mute
    }
  };

  const badge = (
    <button type="button" className={`video-first-badge ${badgeClassName}`} onClick={toggleSound}
      aria-pressed={soundOn} aria-label={soundOn ? "Turn sound off" : "Turn sound on"}>
      {soundOn ? `🔊 ${label}sound on` : `🔇 ${label}sound off`}
    </button>
  );

  if (!src || src.kind === "file") {
    return (
      <>
        <video ref={videoRef} autoPlay muted loop playsInline preload="auto" poster={poster}
          aria-label="NUVIQ showreel">
          <source src={videoUrl} type={videoUrl.endsWith(".webm") ? "video/webm" : "video/mp4"} />
        </video>
        {badge}
      </>
    );
  }
  return (
    <>
      <iframe key={soundOn ? "sound" : "muted"} title="NUVIQ showreel"
        src={playerEmbed(src, { mutedAutoplay: !soundOn }) ?? undefined}
        allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      {badge}
    </>
  );
}
