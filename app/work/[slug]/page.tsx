"use client";
import { use, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { notFound } from "next/navigation";
import { parseVideo, playerEmbed, mp4Fallback } from "@/lib/video";
import { work, reels, films } from "@/lib/data";

const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const ratioOf = (w: (typeof work)[number]) => ("ratio" in w ? (w as { ratio?: string }).ratio : undefined) ?? (w.category === "UGC" ? "9:16" : "16:9");

export default function WorkCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const reel = reels.find(r => r.slug === slug);
  const film = films.find(f => f.slug === slug);
  const counts = reel ?? film;
  const cur = reel
    ? { title: (reel as any).playerTitle ?? reel.title, client: (reel as any).playerBrand ?? "NUVIQ Original", category: "Reels", ratio: "9:16", duration: reel.duration, vimeoId: "", poster: reel.poster, service: "AI Commercial", videoUrl: reel.videoUrl }
    : film
      ? { title: film.title, client: film.client, category: film.category, ratio: "16:9", duration: film.duration, vimeoId: "", poster: film.poster, service: film.service, videoUrl: film.videoUrl }
      : work.find(w => slugify(w.title) === slug);
  const [liked, setLiked] = useState(false);
  if (!cur) notFound();
  const src = parseVideo(("videoUrl" in cur ? (cur as { videoUrl?: string }).videoUrl : undefined)) ?? parseVideo(cur.vimeoId);
  const searchParams = useSearchParams();
  const ratio = searchParams.get("ratio") === "9:16" ? "9:16" : ratioOf(cur);
  // Suggested: fully random from every reel + film, reshuffled on each video page
  const pool = [
    ...reels.filter(r => r.slug !== slug).map(r => ({ title: (r as any).playerTitle ?? r.title, client: (r as any).playerBrand ?? "NUVIQ Original", service: "AI Commercial", poster: r.poster, duration: r.duration, slug: r.slug, kind: "reel" as const })),
    ...films.filter(f => f.slug !== slug).map(f => ({ title: f.title, client: f.client, service: f.service, poster: f.poster, duration: f.duration, slug: f.slug, kind: "film" as const })),
  ];
  const [similar, setSimilar] = useState<typeof pool>([]);
  useEffect(() => {
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; }
    setSimilar(shuffled.slice(0, 8));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = `${cur.title} — ${cur.client} | NUVIQ AI Studio`;

  return (
    <section className="case-section"><div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "VideoObject",
          name: (cur as {playerTitle?:string}).playerTitle ?? cur.title, description: `${(cur as {playerTitle?:string}).playerTitle ?? cur.title} — AI ad by NUVIQ AI Studio for ${(cur as {playerBrand?:string}).playerBrand ?? cur.client}.`,
          thumbnailUrl: `https://nuviqaistudio.com${cur.poster}`, uploadDate: "2027-01-02",
          contentUrl: (cur as {videoUrl?:string}).videoUrl,
        }) }} />
        <Link href="/work" className="case-back">← All work</Link>
      <div className="case-page case-page-standalone">
        <div className="case-main">
          <p className="case-brand">NUVIQ <span>AI STUDIO</span></p>
          <div className={`case-player ${ratio === "9:16" ? "case-vertical" : ""}`}>
            {src && (src.kind === "file" ? (
              <video autoPlay controls playsInline poster={cur.poster} controlsList="nodownload" disablePictureInPicture draggable={false} onContextMenu={e => e.preventDefault()}><source src={src.url} type={src.url.endsWith(".webm") ? "video/webm" : "video/mp4"} />{mp4Fallback(src.url) && <source src={mp4Fallback(src.url)} type="video/mp4" />}</video>
            ) : (
              <iframe title={cur.title} src={playerEmbed(src) ?? undefined}
                allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
            ))}
          </div>
          <p className="case-meta">{cur.service} · {cur.client} · 2026 · {cur.duration}</p>
          {counts && (
            <div className="case-counts">
              <span>👁 {counts.views.toLocaleString()} views</span>
              <button type="button" className={liked ? "on" : ""} onClick={() => setLiked(!liked)} aria-pressed={liked}>
                ♥ {(counts.likes + (liked ? 1 : 0)).toLocaleString()}
              </button>
              <span>💬 {counts.comments.toLocaleString()}</span>
              <span>↗ {counts.shares.toLocaleString()} shares</span>
            </div>
          )}
          <h1 className="case-title">{cur.title}</h1>
          <p className="case-desc">A {cur.service.toLowerCase()} for {cur.client} — directed, generated and finished by NUVIQ, with no shoot day.</p>
          <p className="case-tags">#{cur.category.replace(/\s/g, "").toLowerCase()} #{cur.client.replace(/\s/g, "").toLowerCase()}</p>

          <div className="case-share">
            <span>Share</span>
            <a target="_blank" rel="noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}>Facebook</a>
            <a target="_blank" rel="noreferrer" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}>X</a>
            <a target="_blank" rel="noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}>LinkedIn</a>
            <a target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`}>WhatsApp</a>
            <button onClick={() => navigator.clipboard?.writeText(shareUrl)}>Copy link</button>
          </div>

          <section className="case-study">
            <h3>Case study</h3>
            <div className="case-facts">
              <p>Industry<b>{cur.client}</b></p>
              <p>Service<b>{cur.service}</b></p>
              <p>Format<b>{ratio}, {cur.duration}</b></p>
            </div>
            <h4>Project overview</h4>
            <p>{cur.title} is a {cur.service.toLowerCase()} made for {cur.client}. Everything in it was created with AI and finished by human directors and editors — no camera crew, no shoot day.</p>
            <h4>The problem</h4>
            <ol>
              <li>A live shoot would need a location, cast, crew and several days, making a short ad costly.</li>
              <li>The film had to feel warm and real, not like stock footage stitched together.</li>
              <li>The same story had to work across {ratio === "9:16" ? "Reels, TikTok and Shorts" : "YouTube, Facebook and in-store screens"}.</li>
            </ol>
            <h4>Our solution</h4>
            <ol>
              <li>We wrote a short story around the brief and planned every shot as a storyboard before generation.</li>
              <li>We built cast, product and locations with AI, keeping faces, clothes and branding consistent shot to shot.</li>
              <li>We edited, graded and mixed it like a filmed commercial, so it plays like a real shoot.</li>
            </ol>
            <h4>How we made it</h4>
            <ol>
              <li><b>Brief and script</b> — goal, audience and the one message the video must carry.</li>
              <li><b>Look, cast and storyboard</b> — references and characters fixed before generating.</li>
              <li><b>Shot generation and selects</b> — many takes, only frame-perfect shots kept.</li>
              <li><b>Edit, grade and sound</b> — colour, music, voice and export for every platform.</li>
            </ol>
            <h4>Tools</h4>
            <p className="case-tools"><span>AI image generation</span><span>AI video generation</span><span>Edit and colour grade</span><span>Sound design</span></p>
            <h4>Deliverables</h4>
            <ul><li>{cur.duration} {ratio === "9:16" ? "vertical" : "landscape"} video ({ratio})</li></ul>
            <h4>The result</h4>
            <p>A finished {ratio === "9:16" ? "vertical" : "landscape"} film for {cur.client}, ready to post — made without a camera crew.</p>
            <Link href="/contact" className="btn btn-gold" style={{ marginTop: 18 }}>Make one like this ↗</Link>
          </section>
        </div>

        <aside className="case-side">
          <h3>Suggested videos</h3>
          <div className="case-similar">
            {similar.map(w => (
              <Link key={w.title} href={`/work/${w.slug}${w.kind === "reel" ? "?ratio=9:16" : ""}`} className="sim-card">
                <span className={`sim-media ${w.kind === "reel" ? "sim-reel" : ""}`}>
                  {w.kind === "reel" && <img className="sim-blur" src={w.poster} alt="" aria-hidden="true" loading="lazy" />}
                  <img className="sim-main" src={w.poster} alt={w.title} loading="lazy" /><i>▶</i><em>{w.duration}</em>
                </span>
                <b>{w.title}</b><span>{w.client} · {w.service}</span>
              </Link>
            ))}
            {similar.length === 0 && <p className="sim-empty">More {ratio} films coming soon.</p>}
          </div>
        </aside>
      </div>
    </div></section>
  );
}
