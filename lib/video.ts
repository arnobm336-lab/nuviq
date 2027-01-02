export type VideoSource =
  | { kind: "vimeo"; id: string; hash?: string }
  | { kind: "youtube"; id: string }
  | { kind: "file"; url: string };

/**
 * Accepts whatever link Arnob pastes — no need to choose a platform first:
 *   https://vimeo.com/123456789            (or unlisted: /123456789/abcdef1234)
 *   https://www.youtube.com/watch?v=XXXX   (or youtu.be/XXXX, /shorts/XXXX)
 *   https://…/film.mp4  /  .webm           (direct file, e.g. the current hero)
 * A bare Vimeo number ("123456789") also works, for the old vimeoId fields.
 */
export function parseVideo(input?: string | null): VideoSource | null {
  if (!input) return null;
  const raw = input.trim();
  if (!raw) return null;
  if (/^\d+$/.test(raw)) return { kind: "vimeo", id: raw };

  // Relative site path, e.g. https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-01.webm
  if (/^\//.test(raw) && /\.(mp4|webm|mov)(\?|$)/i.test(raw)) return { kind: "file", url: raw };

  let url: URL;
  try { url = new URL(raw); } catch { return null; }
  const host = url.hostname.replace(/^www\.|^player\./, "");

  if (host === "vimeo.com") {
    const parts = url.pathname.split("/").filter(Boolean);
    const id = parts.find((p) => /^\d+$/.test(p));
    if (!id) return null;
    const hash = parts[parts.indexOf(id) + 1] || url.searchParams.get("h") || undefined;
    return { kind: "vimeo", id, hash };
  }

  if (host === "youtube.com" || host === "youtube-nocookie.com" || host === "youtu.be") {
    const parts = url.pathname.split("/").filter(Boolean);
    const id =
      url.searchParams.get("v") ||
      (host === "youtu.be" ? parts[0] : undefined) ||
      (["shorts", "embed", "live"].includes(parts[0]) ? parts[1] : undefined);
    return id ? { kind: "youtube", id } : null;
  }

  if (/\.(mp4|webm|mov)(\?|$)/i.test(url.pathname + url.search)) {
    return { kind: "file", url: raw };
  }
  return null;
}

/** Muted, looping, chrome-free preview (hover cards / hero background). */
export function previewEmbed(src: VideoSource): string | null {
  if (src.kind === "vimeo") {
    const h = src.hash ? `h=${src.hash}&` : "";
    return `https://player.vimeo.com/video/${src.id}?${h}background=1&autoplay=1&muted=1&loop=1&autopause=0`;
  }
  if (src.kind === "youtube") {
    return `https://www.youtube-nocookie.com/embed/${src.id}?autoplay=1&mute=1&loop=1&playlist=${src.id}&controls=0&rel=0&modestbranding=1&playsinline=1`;
  }
  return null; // direct files render as <video>
}

/** Full player with controls + sound (lightbox / hero showreel). */
export function playerEmbed(src: VideoSource, opts?: { mutedAutoplay?: boolean }): string | null {
  if (src.kind === "vimeo") {
    const h = src.hash ? `h=${src.hash}&` : "";
    const muted = opts?.mutedAutoplay ? "&muted=1&loop=1" : "";
    return `https://player.vimeo.com/video/${src.id}?${h}autoplay=1${muted}&title=0&byline=0&portrait=0&color=e8d9b8`;
  }
  if (src.kind === "youtube") {
    const muted = opts?.mutedAutoplay ? "&mute=1&loop=1&playlist=" + src.id : "";
    return `https://www.youtube-nocookie.com/embed/${src.id}?autoplay=1${muted}&rel=0&modestbranding=1&playsinline=1`;
  }
  return null;
}

// Safari/iPhone fallback: Cloudinary serves H.264 mp4 from the same asset
export const mp4Fallback = (url?: string) => url && url.includes("res.cloudinary.com") && url.endsWith(".webm") ? url.replace(/\.webm$/, ".mp4") : undefined;

/** Lighter Cloudinary preview for cards (less lag); full quality in player. */
export function previewUrl(url: string, width = 640): string {
  return url.includes("res.cloudinary.com") && url.includes("/upload/")
    ? url.replace("/upload/", `/upload/w_${width},q_auto/`) : url;
}
