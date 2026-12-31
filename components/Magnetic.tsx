"use client";
import { useEffect } from "react";
// Magnetic buttons: every .btn / button pulls gently toward the cursor, springs back on leave.
export default function Magnetic() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const els = () => Array.from(document.querySelectorAll<HTMLElement>(".btn, .auth-social, .chip-btn"));
    const onMove = (e: MouseEvent) => {
      for (const el of els()) {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(x, y);
        if (d < 90) { el.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`; el.style.transition = "transform .18s ease-out"; }
        else if (el.style.transform) { el.style.transform = ""; el.style.transition = "transform .45s cubic-bezier(.2,1.6,.4,1)"; }
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return null;
}
