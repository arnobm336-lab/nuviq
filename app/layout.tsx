import type { Metadata } from "next";
import { Cinzel, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import LogoMark from "@/components/LogoMark";
import Effects from "@/components/Effects";
import Floating from "@/components/FloatingLazy";
import StudioLight from "@/components/features/studio-light/StudioLight";
import FilmGrain from "@/components/features/film-grain/FilmGrain";
import { features } from "@/config/features";
import Magnetic from "@/components/Magnetic";
import MediaGuard from "@/components/MediaGuard";
import { CurrencyProvider } from "@/components/Currency";
import Link from "next/link";
import Script from "next/script";

const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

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
      <body className={`${cinzel.variable} ${manrope.variable} ${jetbrainsMono.variable}`} style={{ ["--serif" as string]: "var(--font-cinzel), Georgia, serif", ["--sans" as string]: "var(--font-manrope), system-ui, sans-serif" }}>
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-5FGHM88Q');`}</Script>
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5FGHM88Q" height="0" width="0" style={{ display: "none", visibility: "hidden" }} /></noscript>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-V5VRXQSHBS" strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-V5VRXQSHBS');`}</Script>
        <Script id="clarity" strategy="afterInteractive">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","102pk7cjt69");`}</Script>
        <CurrencyProvider>
          <Preloader />
          <MediaGuard /><Magnetic />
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
                  <div className="footer-socials">
                    <a href="https://www.linkedin.com/in/hasibul-hassan-045035255" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.16h4.52V23H.24zM8.34 8.16h4.33v2.03h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.92V23h-4.52v-7.23c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.81V23H8.34z"/></svg></a>
                    <a href="https://www.instagram.com/nuviqaistudio/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none"/></svg></a>
                    <a href="https://www.facebook.com/profile.php?id=61594045042980" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 23v-8.2h2.76l.41-3.2H13.5V9.56c0-.93.26-1.56 1.58-1.56h1.7V5.14c-.3-.04-1.3-.13-2.47-.13-2.45 0-4.13 1.5-4.13 4.24v2.35H7.42v3.2h2.76V23z"/></svg></a>
                    <a href="https://wa.me/8801619963669" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.91C21.94 6.45 17.5 2 12.04 2zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24s-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg></a>
                  </div>
                </div>
                <div className="footer-col"><h4>Studio</h4><Link href="/work">Work</Link><Link href="/services">Services</Link><Link href="/pricing">Pricing</Link><Link href="/studio">About</Link></div>
                <div className="footer-col"><h4>Services</h4><Link href="/services">AI Commercials</Link><Link href="/services">AI UGC Ads</Link><Link href="/services">Product Photoshoots</Link><Link href="/services">Motion &amp; Logo</Link></div>
                <div className="footer-col"><h4>Start</h4><Link href="/contact">Book a call</Link><Link href="/contact">Get a quote</Link><Link href="/concepts">Design concepts</Link><Link href="/blog">Blog</Link></div>
              </div>
              <div className="footer-base"><span>© {new Date().getFullYear()} NUVIQ AI Studio. All rights reserved.</span><span><Link href="/privacy">Privacy Policy</Link> · <Link href="/terms">Terms &amp; Conditions</Link></span><span>Dhaka · Working worldwide</span></div>
            </div>
          </footer>
        {features.studioLight && <StudioLight />}
        {features.filmGrain && <FilmGrain />}
        <Floating />
        </CurrencyProvider>
      </body>
    </html>
  );
}
