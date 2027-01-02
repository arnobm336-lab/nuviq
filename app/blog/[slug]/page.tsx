import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/blog";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find(p => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} — NUVIQ AI Studio`,
    description: post.description,
    alternates: { canonical: `https://nuviqaistudio.com/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date },
  };
}
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find(p => p.slug === slug);
  if (!post) notFound();
  const schema = {
    "@context": "https://schema.org", "@type": "Article",
    headline: post.title, description: post.description, datePublished: post.date,
    author: { "@type": "Organization", name: "NUVIQ AI Studio" },
    publisher: { "@type": "Organization", name: "NUVIQ AI Studio" },
    mainEntityOfPage: `https://nuviqaistudio.com/blog/${post.slug}`,
  };
  return (
    <section className="section"><div className="wrap" style={{ maxWidth: 820 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Link href="/blog" className="case-back">← All articles</Link>
      <p className="eyebrow" data-reveal style={{ marginTop: 18 }}>{post.date} · {post.readMins} min read</p>
      <h1 data-reveal style={{ marginTop: 14 }}>{post.title}</h1>
      {post.sections.map(s => (
        <div key={s.heading} data-reveal>
          <h2 style={{ margin: "34px 0 12px" }}>{s.heading}</h2>
          {s.body.map((para, i) => <p key={i} style={{ lineHeight: 1.8, marginBottom: 14 }}>{para}</p>)}
        </div>
      ))}
      <div data-reveal style={{ marginTop: 44 }}>
        <Link href="/pricing" className="btn btn-gold">See pricing ↗</Link>{" "}
        <Link href="/contact" className="btn btn-ghost">Start a project</Link>
      </div>
    </div></section>
  );
}
