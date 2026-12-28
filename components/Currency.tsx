"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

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
  const { format, currency } = useCurrency();
  return <span key={currency} className={`price-flip ${className || ""}`}>{format(bdt)}</span>;
}
