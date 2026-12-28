import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nuviq.studio";
  return { rules: { userAgent: "*", allow: "/", disallow: "/concepts" }, sitemap: `${siteUrl}/sitemap.xml` };
}
