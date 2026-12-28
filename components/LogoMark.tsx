"use client";
import Image from "next/image";

/** The NUVIQ logo with a living spotlight shine. Black blends into the dark theme. */
export default function LogoMark({ className = "", width = 150 }: { className?: string; width?: number }) {
  return (
    <span className={`logo-mark ${className}`}>
      <Image src="/images/nuviq-logo.webp" alt="NUVIQ AI Studio" width={width} height={width} priority />
      <span className="logo-shine" aria-hidden="true" />
    </span>
  );
}
