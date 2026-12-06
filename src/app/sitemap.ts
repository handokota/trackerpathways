import type { MetadataRoute } from "next";

const siteUrl = "https://trackerpathways.org";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
