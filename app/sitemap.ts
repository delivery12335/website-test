import type { MetadataRoute } from "next";

const siteUrl = "https://getsyntra.site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacy", "/terms"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date("2026-07-28"),
    changeFrequency: path ? ("yearly" as const) : ("weekly" as const),
    priority: path ? 0.4 : 1,
  }));
}
