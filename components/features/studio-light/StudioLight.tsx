"use client";
import { useEffect, useRef } from "react";
import { useIsFinePointer, useMediaQuery, usePageVisible, useReducedMotion } from "@/lib/hooks";
import styles from "./studio-light.module.css";

export default function StudioLight() {
  const fine = useIsFinePointer();
  const wide = useMediaQuery("(min-width: 1024px)");
  const visible = usePageVisible();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fine || !wide || !visible || reduced) return;
    const el = ref.current; if (!el) return;
    let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty, raf = 0, spotRaf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY; el.style.opacity = "";
      if (!spotRaf) spotRaf = requestAnimationFrame(() => {
        spotRaf = 0;
        document.querySelectorAll<HTMLElement>("[data-spot]").forEach(card => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${tx - r.left}px`);
          card.style.setProperty("--my", `${ty - r.top}px`);
        });
      });
    };
    const leave = () => { el.style.opacity = "0"; };
    const tick = () => {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); cancelAnimationFrame(spotRaf);
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave); };
  }, [fine, wide, visible, reduced]);

  if (!fine || !wide || reduced) return null;
  return <div ref={ref} className={styles.light} aria-hidden="true" />;
}
