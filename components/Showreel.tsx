"use client";
import { useEffect, useRef, useState } from "react";
import { parseVideo, playerEmbed, mp4Fallback } from "@/lib/video";

/**
 * Autoplay-muted video with NO media controls.
 * control="badge" (hero): sound on/off badge, off by default, click toggles.
 * control="volume" (spotlight): volume slider top-left, starts at 0.
 * `label` prefixes the badge text (hero: "Showreel — ").
 */
export function Showreel({ videoUrl, poster, label = "Showreel — ", badgeClassName = "", control = "badge" }:
  { videoUrl: string; poster?: string; label?: string; badgeClassName?: string; control?: "badge" | "volume" | "both" }) {
  const src = parseVideo(videoUrl);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [volume, setVolume] = useState(0);
  const [sliderVisible, setSliderVisible] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  // YouTube-style: slider shows on mouse move over the video,
  // hides after 2.5s idle or when the mouse leaves.
  useEffect(() => {
    if (control === "badge") return;
    const frame = sliderRef.current?.parentElement;
    if (!frame) return;
    let timer: ReturnType<typeof setTimeout>;
    const show = () => {
      setSliderVisible(true);
      clearTimeout(timer);
      timer = setTimeout(() => setSliderVisible(false), 2500);
    };
    const hide = () => { clearTimeout(timer); setSliderVisible(false); };
    frame.addEventListener("mousemove", show);
    frame.addEventListener("touchstart", show, { passive: true });
    frame.addEventListener("mouseleave", hide);
    return () => {
      clearTimeout(timer);
      frame.removeEventListener("mousemove", show);
      frame.removeEventListener("touchstart", show);
      frame.removeEventListener("mouseleave", hide);
    };
  }, [control]);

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
      if (!soundOn) { v.volume = 1; setVolume(100); v.play().catch(() => {}); } else setVolume(0);
      setSoundOn(!soundOn);
    } else {
      setSoundOn(!soundOn); // iframe: re-render embed with/without mute
    }
  };

  const changeVolume = (value: number) => {
    setVolume(value);
    const v = videoRef.current; if (!v) return;
    v.volume = value / 100;
    v.muted = value === 0;
    setSoundOn(value > 0);
    if (value > 0) v.play().catch(() => {});
  };

  const slider = (
    <div ref={sliderRef} className={`video-volume ${sliderVisible ? "show" : ""} ${control === "both" ? (badgeClassName ? badgeClassName + "-volume" : "hero-volume") : badgeClassName}`}>
      <span aria-hidden="true">{volume === 0 ? "🔇" : volume < 50 ? "🔉" : "🔊"}</span>
      <input type="range" min={0} max={100} value={volume} aria-label="Video volume"
        onChange={e => changeVolume(Number(e.target.value))} />
    </div>
  );
  const soundBadge = (
    <button type="button" className={`video-first-badge ${badgeClassName} ${control === "both" ? "yt-badge" : ""} ${sliderVisible ? "show" : ""}`} onClick={toggleSound}
      aria-pressed={soundOn} aria-label={soundOn ? "Turn sound off" : "Turn sound on"}>
      <span className="badge-mic" aria-hidden="true">{soundOn ? "🔊" : "🔇"}</span><span className="badge-text">{soundOn ? `🔊 ${label}sound on` : `🔇 ${label}sound off`}</span>
    </button>
  );
  const badge = control === "volume" ? slider : control === "both" ? <>{soundBadge}{slider}</> : soundBadge;

  if (!src || src.kind === "file") {
    return (
      <>
        <video ref={videoRef} autoPlay muted loop playsInline preload="auto" poster={poster} controlsList="nodownload" disablePictureInPicture draggable={false} onContextMenu={e => e.preventDefault()}
          aria-label="NUVIQ showreel">
          <source src={videoUrl} type={videoUrl.endsWith(".webm") ? "video/webm" : "video/mp4"} />
          {mp4Fallback(videoUrl) && <source src={mp4Fallback(videoUrl)} type="video/mp4" />}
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
