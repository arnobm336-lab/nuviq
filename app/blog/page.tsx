import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/blog";
export const metadata: Metadata = {
  title: "Blog — AI Advertising Insights",
  description: "Guides on AI commercials, pricing and advertising strategy for brands in Bangladesh and worldwide, from NUVIQ AI Studio.",
  openGraph: { images: [{ url: "/images/showreel-poster.webp", alt: "NUVIQ AI Studio" }] },
  alternates: { canonical: "https://nuviqaistudio.com/blog" },
};
const fmtDate = (iso: string) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
export default function BlogPage() {
  return (
    <section className="blog-page"><div className="blog-container">
      <p className="eyebrow" data-reveal>Blog</p>
      <h1 className="blog-heading" data-reveal>AI advertising,<br />explained.</h1>
      <div className={`blog-grid ${posts.length >= 3 ? "blog-grid-3" : ""}`}>
        {posts.map(p => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="blog-card" data-reveal>
            <p className="blog-date">{fmtDate(p.date)} · {p.readMins} min read</p>
            <h2 className="blog-card-title">{p.title}</h2>
            <p className="blog-desc">{p.description}</p>
            <span className="blog-btn">Read article ↗</span>
          </Link>
        ))}
      </div>
    </div></section>
  );
}
