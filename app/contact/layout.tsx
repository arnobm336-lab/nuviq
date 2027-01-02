import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact — Start a Project",
  description: "Tell NUVIQ AI Studio what you're selling. Get a quote for AI commercials, product films, reels and design.",
  openGraph: { images: [{ url: "/images/showreel-poster.webp", alt: "NUVIQ AI Studio" }] },
  alternates: { canonical: "https://nuviqaistudio.com/contact" },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
