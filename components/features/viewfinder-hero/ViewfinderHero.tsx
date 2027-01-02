"use client";
import { useEffect, useRef, useState } from "react";
import { useInView, usePageVisible, useReducedMotion } from "@/lib/hooks";
import styles from "./viewfinder.module.css";

const fmt = (t: number) => {
  const f = Math.floor((t % 1) * 24), s = Math.floor(t) % 60,
    m = Math.floor(t / 60) % 60, h = Math.floor(t / 3600);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(h)}:${p(m)}:${p(s)}:${p(f)}`;
};

export default function ViewfinderHero() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.05 });
  const visible = usePageVisible();
  const reduced = useReducedMotion();
  const [tc, setTc] = useState("00:00:00:00");
  const startRef = useRef(0);
  useEffect(() => {
    if (!inView || !visible) return;
    if (!startRef.current) startRef.current = performance.now();
    let raf = 0;
    const tick = () => {
      const video = ref.current?.closest("section")?.querySelector("video");
      const t = video && !video.paused ? video.currentTime : (performance.now() - startRef.current) / 1000;
      setTc(fmt(t));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, visible, ref]);
  return (
    <div ref={ref} className={styles.hud} aria-hidden="true">
      <span className={`${styles.corner} ${styles.tl}`} /><span className={`${styles.corner} ${styles.tr}`} />
      <span className={`${styles.corner} ${styles.bl}`} /><span className={`${styles.corner} ${styles.br}`} />
      <span className={`${styles.rec} nq-mono`}><i className={reduced ? styles.dotStatic : styles.dot} />REC</span>
      <span className={`${styles.tc} nq-mono`}>{tc}</span>
      <span className={`${styles.label} nq-mono`}>24 FPS · 16:9</span>
    </div>
  );
}
