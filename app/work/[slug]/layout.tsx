import type { Metadata } from "next";
import { reels, films } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const reel = reels.find(r => r.slug === slug);
  const film = films.find(f => f.slug === slug);
  const title = reel ? `${(reel as any).playerTitle ?? reel.title} AI Ad Reel` : film ? `${film.title} AI Commercial` : "AI Ad";
  const brand = reel ? ((reel as any).playerBrand ?? "NUVIQ Original") : film?.client ?? "NUVIQ";
  return {
    title: `${title} — NUVIQ AI Studio`,
    description: `Watch the ${title} for ${brand}, made by NUVIQ AI Studio without a shoot.`,
    alternates: { canonical: `https://nuviqaistudio.com/work/${slug}` },
    openGraph: { images: [{ url: (reel ?? film)?.poster ?? "/images/showreel-poster.webp", alt: title }] },
  };
}
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
