"use client";
import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";

export type CurrencyCode = "BDT" | "USD" | "EUR" | "GBP" | "JPY" | "CAD" | "AUD" | "NZD" | "CHF" | "AED" | "INR";
// Indicative rates from BDT — update in one place, or wire to a live FX API.
export const RATES: Record<CurrencyCode, { rate: number; symbol: string; label: string }> = {
  BDT: { rate: 1, symbol: "৳", label: "BDT ৳" },
  USD: { rate: 0.0083, symbol: "$", label: "USD $" },
  EUR: { rate: 0.0076, symbol: "€", label: "EUR €" },
  GBP: { rate: 0.0065, symbol: "£", label: "GBP £" },
  JPY: { rate: 1.29, symbol: "¥", label: "JPY ¥" },
  CAD: { rate: 0.0119, symbol: "$", label: "CAD $" },
  AUD: { rate: 0.0128, symbol: "$", label: "AUD $" },
  NZD: { rate: 0.0143, symbol: "$", label: "NZD $" },
  CHF: { rate: 0.0073, symbol: "CHF ", label: "CHF" },
  AED: { rate: 0.0305, symbol: "AED ", label: "AED" },
  INR: { rate: 0.69, symbol: "₹", label: "INR ₹" },
};

const Ctx = createContext<{ currency: CurrencyCode; setCurrency: (c: CurrencyCode) => void; format: (bdt: number) => string }>({
  currency: "BDT", setCurrency: () => {}, format: (n) => `৳${n.toLocaleString()}`,
});

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("BDT");
  useEffect(() => {
    const saved = localStorage.getItem("nuviq-currency") as CurrencyCode | null;
    if (saved && RATES[saved]) setCurrencyState(saved);
    else if (Intl.DateTimeFormat().resolvedOptions().timeZone !== "Asia/Dhaka") setCurrencyState("USD");
  }, []);
  const setCurrency = (c: CurrencyCode) => { setCurrencyState(c); localStorage.setItem("nuviq-currency", c); };
  const format = (bdt: number) => {
    const v = bdt * RATES[currency].rate;
    const rounded = currency === "BDT" || currency === "INR" || currency === "JPY" ? Math.round(v / 100) * 100 : Math.round(v / 5) * 5;
    return `${RATES[currency].symbol}${rounded.toLocaleString("en-US")}`;
  };
  return <Ctx.Provider value={{ currency, setCurrency, format }}>{children}</Ctx.Provider>;
}
export const useCurrency = () => useContext(Ctx);
export function Price({ bdt, className }: { bdt: number; className?: string }) {
  const { currency } = useCurrency();
  const target = (() => { const v = bdt * RATES[currency].rate;
    return currency === "BDT" || currency === "INR" || currency === "JPY" ? Math.round(v / 100) * 100 : Math.round(v / 5) * 5; })();
  const [shown, setShown] = useState(target);
  const prev = useRef(target);
  useEffect(() => {
    const from = prev.current; prev.current = target;
    if (from === target || matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(target); return; }
    const start = performance.now(); let raf = 0;
    const tick = (t: number) => { const k = Math.min(1, (t - start) / 600);
      const e = 1 - Math.pow(1 - k, 3);
      setShown(Math.round(from + (target - from) * e));
      if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return <span className={`price-flip price-roll ${className || ""}`}>{RATES[currency].symbol}{shown.toLocaleString("en-US")}</span>;
}
