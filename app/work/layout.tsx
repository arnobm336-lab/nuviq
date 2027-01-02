import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "AI Ad Portfolio: Commercials & Reels",
  description: "Watch NUVIQ AI Studio's portfolio: AI commercials, product films and ad reels made for brands without a shoot.",
  openGraph: { images: [{ url: "/images/film-06.webp", alt: "NUVIQ AI Studio" }] },
  alternates: { canonical: "https://nuviqaistudio.com/work" },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
