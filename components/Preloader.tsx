"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * NUVIQ preloader: the logo's studio spotlight switches on, a beam sweeps
 * across the wordmark, film-strip perforations run, then the curtains lift.
 * Shows once per session; click to skip. A short logo pulse marks route changes.
 */
export default function Preloader() {
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");
  const [progress, setProgress] = useState(0);
  const [pulse, setPulse] = useState(false);
  const pathname = usePathname();
  const [first, setFirst] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("nuviq-preloaded")) { setPhase("gone"); return; }
    document.body.style.overflow = "hidden";
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(100, Math.round(((t - start) / 1700) * 100));
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);
    const finish = () => {
      sessionStorage.setItem("nuviq-preloaded", "1");
      setPhase("out");
      document.body.style.overflow = "";
      setTimeout(() => setPhase("gone"), 950);
    };
    (window as unknown as { __nuviqSkip?: () => void }).__nuviqSkip = finish;
    return () => { cancelAnimationFrame(raf); document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    if (first) { setFirst(false); return; }
    setPulse(true);
    const t = setTimeout(() => setPulse(false), 650);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <>
      {phase !== "gone" && (
        <div className={`preloader ${phase === "out" ? "preloader-out" : ""}`}
          onClick={() => (window as unknown as { __nuviqSkip?: () => void }).__nuviqSkip?.()}
          role="status" aria-label="Loading NUVIQ AI Studio">
          <div className="preloader-curtain left" />
          <div className="preloader-curtain right" />
          <div className="preloader-beam" />
          <div className="preloader-core">
            <div className="preloader-logo-wrap">
              <Image src="/images/nuviq-logo.webp" alt="NUVIQ AI Studio" width={560} height={560} priority className="preloader-logo" />
              <span className="preloader-lamp" aria-hidden="true" />
              <span className="preloader-shine" />
            </div>
            <div className="preloader-filmstrip" aria-hidden="true"><span /></div>
            <div className="preloader-meta">
              <span>AI STUDIO — LOADING THE SET</span>
              <b>{progress}%</b>
            </div>
            <div className="preloader-bar"><i style={{ width: `${progress}%` }} /></div>
          </div>
        </div>
      )}
      <div className={`route-pulse ${pulse ? "on" : ""}`} aria-hidden="true">
        <Image src="/images/nuviq-logo.webp" alt="" width={220} height={220} />
      </div>
      <SpotlightCursor />
    </>
  );
}

/** A soft champagne spotlight that follows the cursor (desktop only). */
function SpotlightCursor() {
  useEffect(() => {
    if (matchMedia("(pointer: coarse)").matches) return;
    const el = document.createElement("div");
    el.className = "cursor-spotlight";
    document.body.appendChild(el);
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
    const move = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      el.style.transform = `translate(${x - 260}px, ${y - 260}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("mousemove", move); raf = requestAnimationFrame(loop);
    return () => { removeEventListener("mousemove", move); cancelAnimationFrame(raf); el.remove(); };
  }, []);
  return null;
}
