// Exact prices from the pricing page (components/PricingPlans.tsx). Keep in sync.
export type QuoteOption = { id: string; label: string; priceBDT: number };
export const VIDEO_TYPES: { id: string; label: string; tiers: QuoteOption[]; popup?: boolean }[] = [
  { id: "commercial", label: "AI Commercial", tiers: [
    { id: "15-30s", label: "15–30s", priceBDT: 8000 }, { id: "31-45s", label: "31–45s", priceBDT: 12000 }, { id: "45-60s", label: "45–60s", priceBDT: 16000 }] },
  { id: "ovc", label: "AI OVC", tiers: [
    { id: "15-30s", label: "15–30s", priceBDT: 10000 }, { id: "31-45s", label: "31–45s", priceBDT: 15000 }, { id: "46-60s", label: "46–60s", priceBDT: 20000 }] },
  { id: "tvc", label: "AI TVC", tiers: [
    { id: "15-30s", label: "15–30s", priceBDT: 15000 }, { id: "31-45s", label: "31–45s", priceBDT: 22500 }, { id: "45-60s", label: "45–60s", priceBDT: 30000 }] },
  { id: "popup", label: "Pop-up Commercial", popup: true, tiers: [
    { id: "popup", label: "Start from", priceBDT: 5000 }] },
];
export const PHOTO_OPTIONS: QuoteOption[] = [
  { id: "2", label: "2 Images", priceBDT: 500 }, { id: "5", label: "5 Images", priceBDT: 1000 }, { id: "10", label: "10 Images", priceBDT: 2000 },
];
export const DESIGN_OPTIONS: QuoteOption[] = [
  { id: "logo", label: "Logo Design", priceBDT: 2000 }, { id: "banner", label: "Banner Design", priceBDT: 2000 }, { id: "packaging", label: "Packaging Design", priceBDT: 6000 },
];
export const COMBO_OPTIONS: QuoteOption[] = [
  { id: "essential", label: "Essential", priceBDT: 32000 }, { id: "studio-pro", label: "Studio Pro", priceBDT: 60000 }, { id: "scale", label: "Scale", priceBDT: 110000 },
];
export const ADDONS = { complexBDT: 3000, revisionBDT: 1000, fastRate: 0.2, popupFastRate: 0.25 };
