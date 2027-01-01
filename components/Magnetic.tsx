"use client";
import { useEffect } from "react";
// Magnetic buttons + card tilt + scroll progress + counters.
// Optimized: one rAF-throttled mousemove, tilt only on the hovered card.
export default function Magnetic() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let raf = 0, mx = 0, my = 0, target: EventTarget | null = null;
    let tilted: HTMLElement | null = null, magnet: HTMLElement | null = null;
    const frame = () => {
      raf = 0;
      // tilt: only the card under the cursor
      const card = (target as HTMLElement)?.closest?.(".work-card,.card") as HTMLElement | null;
      if (tilted && tilted !== card) { tilted.style.transform = ""; tilted = null; }
      if (card) {
        const r = card.getBoundingClientRect();
        const rx = ((my - r.top) / r.height - .5) * -6, ry = ((mx - r.left) / r.width - .5) * 6;
        card.style.transition = "transform .15s ease-out";
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        tilted = card;
      }
      // magnetic: only buttons near cursor, checked via closest + neighbours skip
      const btn = (target as HTMLElement)?.closest?.(".btn,.auth-social,.chip-btn") as HTMLElement | null;
      if (magnet && magnet !== btn) { magnet.style.transform = ""; magnet.style.transition = "transform .45s cubic-bezier(.2,1.6,.4,1)"; magnet = null; }
      if (btn) {
        const r = btn.getBoundingClientRect();
        const x = mx - (r.left + r.width / 2), y = my - (r.top + r.height / 2);
        btn.style.transition = "transform .18s ease-out";
        btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
        magnet = btn;
      }
    };
    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; target = e.target; if (!raf) raf = requestAnimationFrame(frame); };
    window.addEventListener("mousemove", onMove, { passive: true });
    // scroll progress (rAF-throttled, transform instead of width)
    const bar = document.createElement("div"); bar.className = "scroll-progress"; document.body.appendChild(bar);
    let sraf = 0;
    const onScroll = () => { if (sraf) return; sraf = requestAnimationFrame(() => { sraf = 0; const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); bar.style.transform = `scaleX(${p})`; }); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    // counter animation
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return; const el = en.target as HTMLElement; io.unobserve(el);
      const m = el.textContent?.match(/^(\d+)(.*)$/); if (!m) return;
      const targetN = +m[1], suffix = m[2], t0 = performance.now();
      const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(targetN * (1 - Math.pow(1 - p, 3))) + suffix; if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { threshold: .5 });
    document.querySelectorAll(".hero-stats b,.brand-stats b").forEach(el => io.observe(el));
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); if (sraf) cancelAnimationFrame(sraf); bar.remove(); io.disconnect(); };
  }, []);
  return null;
}
