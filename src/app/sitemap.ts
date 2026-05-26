import type { MetadataRoute } from "next";

const siteUrl = "https://centrociad.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-05-25"),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteUrl}/logo.png`],
    },
  ];
}
