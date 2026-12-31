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
    // card tilt
    const tilt = (e: MouseEvent) => {
      document.querySelectorAll<HTMLElement>(".work-card,.card,.pricing-scope .card").forEach(el => {
        const r = el.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { if (el.dataset.tilt) { el.style.transform = ""; delete el.dataset.tilt; } return; }
        const rx = ((e.clientY - r.top) / r.height - .5) * -6, ry = ((e.clientX - r.left) / r.width - .5) * 6;
        el.dataset.tilt = "1"; el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`; el.style.transition = "transform .15s ease-out";
      });
    };
    window.addEventListener("mousemove", tilt, { passive: true });
    // scroll progress
    const bar = document.createElement("div"); bar.className = "scroll-progress"; document.body.appendChild(bar);
    const onScroll = () => { const h = document.documentElement; bar.style.width = `${(h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100}%`; };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    // counter animation
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return; const el = en.target as HTMLElement; io.unobserve(el);
      const m = el.textContent?.match(/^(\d+)(.*)$/); if (!m) return;
      const target = +m[1], suffix = m[2], t0 = performance.now();
      const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix; if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { threshold: .5 });
    document.querySelectorAll(".hero-stats b,.brand-stats b").forEach(el => io.observe(el));
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mousemove", tilt); window.removeEventListener("scroll", onScroll); bar.remove(); io.disconnect(); };
  }, []);
  return null;
}
