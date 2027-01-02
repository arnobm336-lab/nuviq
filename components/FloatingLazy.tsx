"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
const Floating = dynamic(() => import("./Floating"), { ssr: false });
export default function FloatingLazy() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const go = () => setReady(true);
    const t = setTimeout(go, 5000);
    addEventListener("scroll", go, { once: true, passive: true });
    return () => { clearTimeout(t); removeEventListener("scroll", go); };
  }, []);
  return ready ? <Floating /> : null;
}
