import type { MetadataRoute } from "next";
import { reels, films } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nuviqaistudio.com";
  const pages = ["", "/work", "/services", "/pricing", "/studio", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((path) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: (path === "" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: path === "" ? 1 : 0.8,
    })),
    ...[...reels, ...films].map((v) => ({
      url: `${siteUrl}/work/${v.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
