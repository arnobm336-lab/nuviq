"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

export default function Effects() {
  const pathname = usePathname();
  const firstRef = useRef(true);
  useEffect(() => {
    if (firstRef.current) { firstRef.current = false; return; }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wipe = document.createElement("div");
    wipe.className = "page-wipe"; document.body.appendChild(wipe);
    requestAnimationFrame(() => wipe.classList.add("go"));
    setTimeout(() => wipe.remove(), 700);
  }, [pathname]);
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.12,            // responsive glide, close to native
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      syncTouch: false,      // native touch scrolling on phones
    });
    lenis.on("scroll", (e: { velocity?: number }) => { ScrollTrigger.update();
      const v = Math.min(3, 1 + Math.abs(e.velocity || 0) / 12);
      document.documentElement.style.setProperty("--marquee-speed", String(v)); });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);   // one clock for Lenis + GSAP = no jitter
    gsap.ticker.lagSmoothing(0);

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 20, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: "power3.out",
          delay: parseFloat(el.dataset.delay || "0"),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, { yPercent: parseFloat(el.dataset.parallax || "-10"), ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.fromTo(".hero-line span", { yPercent: 115 }, { yPercent: 0, duration: 1.15, stagger: 0.12, ease: "power4.out", delay: 0.15 });
    });
    return () => { gsap.ticker.remove(tick); lenis.destroy(); ctx.revert(); ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, [pathname]);
  return null;
}
