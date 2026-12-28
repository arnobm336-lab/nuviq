
import type { Metadata } from "next";
import { Cinzel, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import LogoMark from "@/components/LogoMark";
import Effects from "@/components/Effects";
import { CurrencyProvider } from "@/components/Currency";
import Link from "next/link";

const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nuviq.studio";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: { default: "NUVIQ AI Studio — AI Ads That Look Like a Shoot", template: "%s — NUVIQ AI Studio" },
    icons: { icon: "/images/nuviq-logo.webp", apple: "/images/nuviq-logo.webp" },
    description: "NUVIQ is an AI advertising studio making commercials, product films, UGC ads and social content for brands — human-directed, delivered in days, without a shoot.",
    keywords: ["AI advertising agency", "AI commercials", "AI UGC ads", "product films", "NUVIQ"],
    openGraph: {
        type: "website",
        siteName: "NUVIQ AI Studio",
        title: "NUVIQ AI Studio — AI Ads That Look Like a Shoot",
        description: "Human-directed AI commercials, product films and social content — delivered in days, without a shoot.",
        images: [{ url: "/images/nuviq-logo.webp", alt: "NUVIQ AI Studio" }],
    },
    twitter: { card: "summary_large_image", title: "NUVIQ AI Studio", description: "AI ads that look like a shoot.", images: ["/images/nuviq-logo.webp"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className={`${cinzel.variable} ${manrope.variable}`} style={{ ["--serif" as string]: "var(--font-cinzel), Georgia, serif", ["--sans" as string]: "var(--font-manrope), system-ui, sans-serif" }}>
                <CurrencyProvider>
                    <Preloader />
                    <Effects />
                    <Navbar />
                    <main>{children}</main>
                    <footer>
                        <div className="wrap">
                            <div className="footer-grid">
                                <div>
                                    <LogoMark className="footer-logo" width={340} />
                                    <p style={{ color: "var(--muted)", maxWidth: 320, lineHeight: 1.7, marginTop: 14 }}>
                                        Human-directed AI commercials, product films and social content — delivered in days, without a shoot.
                                    </p>
                                </div>
                                <div className="footer-col"><h4>Studio</h4><Link href="/work">Work</Link><Link href="/services">Services</Link><Link href="/pricing">Pricing</Link><Link href="/studio">About</Link></div>
                                <div className="footer-col"><h4>Services</h4><Link href="/services">AI Commercials</Link><Link href="/services">AI UGC Ads</Link><Link href="/services">Product Photoshoots</Link><Link href="/services">Motion &amp; Logo</Link></div>
                                <div className="footer-col"><h4>Start</h4><Link href="/contact">Book a call</Link><Link href="/contact">Get a quote</Link><Link href="/concepts">Design concepts</Link></div>
                            </div>
                            <div className="footer-base"><span>© {new Date().getFullYear()} NUVIQ AI Studio. All rights reserved.</span><span>Dhaka · Working worldwide</span></div>
                        </div>
                    </footer>
                </CurrencyProvider>
            </body>
        </html>
    );
}
