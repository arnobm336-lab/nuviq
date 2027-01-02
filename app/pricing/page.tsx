import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "AI Commercial Pricing",
  description: "Transparent pricing for AI commercials, TVCs, OVCs, product photography and design. Individual plans and monthly combo packages, in your currency.",
  openGraph: { images: [{ url: "/images/showreel-poster.webp", alt: "NUVIQ AI Studio" }] },
  alternates: { canonical: "https://nuviqaistudio.com/pricing" },
};
import Link from "next/link";
import PricingPlans from "@/components/PricingPlans";
import QuoteCalculator from "@/components/features/quote-calculator/QuoteCalculator";
import { features } from "@/config/features";

const faqs: [string, string][] = [
  ["How much does an AI ad cost?", "It depends on format. Use the currency selector in the navbar — BDT, USD, EUR, GBP and INR all update instantly. Every price here is a starting point; you get a fixed quote in writing within 24 hours of your brief."],
  ["How fast is delivery?", "Most single projects land in 2–7 days. Monthly partners run on a 3–3 day turnaround per piece, with the first cut in 5 days."],
  ["What do you need from us?", "A 15-minute call and one photo of the product, the model or you. We write the script, build the references and send the first cut for approval."],
  ["Who owns the ad?", "You do. Every approved file is yours for digital use, with music and AI voices commercially licensed. Broadcast and OTT licensing is available on request."],
  ["What if we don't like the first cut?", "Two revision rounds are included on every piece. If it still misses the brief, we talk and fix it before any more money changes hands."],
];
export default function PricingPage() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <p className="eyebrow" data-reveal>Pricing</p>
        <h1 data-reveal style={{ marginTop: 18 }}>Honest prices.<br />Your currency.</h1>
        <p data-reveal>Switch currency in the navbar — every price follows.</p>
      </div></section>
      <section className="section" style={{ paddingTop: 20 }}><div className="wrap">
        {features.quoteCalculator && <QuoteCalculator />}
        <PricingPlans />

      </div></section>
    </>
  );
}

