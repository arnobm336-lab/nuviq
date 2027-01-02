import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/blog";
export const metadata: Metadata = {
  title: "Blog — AI Advertising Insights",
  description: "Guides on AI commercials, pricing and advertising strategy for brands in Bangladesh and worldwide, from NUVIQ AI Studio.",
  alternates: { canonical: "https://nuviqaistudio.com/blog" },
};
export default function BlogPage() {
  return (
    <section className="section"><div className="wrap">
      <p className="eyebrow" data-reveal>Blog</p>
      <h1 data-reveal style={{ marginTop: 18 }}>AI advertising,<br />explained.</h1>
      <div className="svc-grid" style={{ marginTop: 40 }}>
        {posts.map(p => (
          <article key={p.slug} className="svc-tile" data-reveal>
            <p className="eyebrow">{p.date} · {p.readMins} min read</p>
            <h2 style={{ margin: "10px 0" }}><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
            <p>{p.description}</p>
            <Link href={`/blog/${p.slug}`} className="btn btn-ghost">Read article ↗</Link>
          </article>
        ))}
      </div>
    </div></section>
  );
}
