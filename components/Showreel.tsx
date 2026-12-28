"use client";
import { useEffect, useRef, useState } from "react";
import { parseVideo, playerEmbed } from "@/lib/video";

/**
 * First-load showreel: autoplay muted with media controls, whatever the source.
 * Badge reads "Showreel — sound off" by default; turning sound on (badge click
 * or the player's own volume control) flips it to "Showreel — sound on".
 */
export function Showreel({ videoUrl, poster }: { videoUrl: string; poster?: string }) {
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
    <button type="button" className="video-first-badge" onClick={toggleSound}
      aria-pressed={soundOn} aria-label={soundOn ? "Mute showreel" : "Unmute showreel"}>
      {soundOn ? "🔊 Showreel — sound on" : "🔇 Showreel — sound off"}
    </button>
  );

  if (!src || src.kind === "file") {
    return (
      <>
        <video ref={videoRef} autoPlay muted loop playsInline controls preload="auto" poster={poster}
          aria-label="NUVIQ showreel"
          onVolumeChange={(e) => setSoundOn(!e.currentTarget.muted && e.currentTarget.volume > 0)}>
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
