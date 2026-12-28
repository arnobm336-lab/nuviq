"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Animated studio-spotlight dust field (Three.js), mouse-reactive. */
export default function ThreeSpotlight() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "low-power" });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100); camera.position.z = 9;
    const COUNT = 550;
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const t = Math.random();               // along the beam
      const spread = 0.25 + t * 3.4;
      pos[i*3]   = -4 + t * 9 + (Math.random()-0.5) * spread;
      pos[i*3+1] = 2.6 - t * 3.2 + (Math.random()-0.5) * spread * 0.7;
      pos[i*3+2] = (Math.random()-0.5) * 3;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ color: 0xe8d9b8, size: 0.04, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending });
    // Light mode: additive champagne vanishes on ivory — switch to deep
    // champagne-brown dust with normal blending so the beam stays visible.
    const applyMode = () => {
      const light = document.documentElement.dataset.mode !== "dark";
      mat.color.set(light ? 0x8a6d3b : 0xe8d9b8);
      mat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
      mat.size = light ? 0.05 : 0.04;
      mat.needsUpdate = true;
    };
    applyMode();
    const modeObserver = new MutationObserver(applyMode);
    modeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });
    const points = new THREE.Points(geo, mat); scene.add(points);
    let mx = 0, my = 0;
    const onMove = (e: MouseEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    addEventListener("mousemove", onMove);
    const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    resize(); addEventListener("resize", resize);
    let raf = 0; const clock = new THREE.Clock();
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(canvas);
    const tick = () => {
      if (!visible) { raf = requestAnimationFrame(tick); return; } // don't burn frames offscreen
      const t = clock.getElapsedTime();
      points.rotation.z = Math.sin(t * 0.12) * 0.05;
      points.position.x += ((mx * 0.9) - points.position.x) * 0.04;
      points.position.y += ((-my * 0.6) - points.position.y) * 0.04;
      mat.opacity = 0.6 + Math.sin(t * 0.8) * 0.18;
      renderer.render(scene, camera); raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); io.disconnect(); modeObserver.disconnect(); removeEventListener("mousemove", onMove); removeEventListener("resize", resize); geo.dispose(); mat.dispose(); renderer.dispose(); };
  }, []);
  return <canvas ref={ref} className="three-canvas" aria-hidden="true" />;
}
