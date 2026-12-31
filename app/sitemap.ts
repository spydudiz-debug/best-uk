import type { MetadataRoute } from "next";
import { SOURCE_RANKED_PAGES } from "@/data/seo-landings/source-ranked-pages";
import { absoluteUrl, getSiteUrl } from "@/lib/site-origin";

/**
 * Dynamic sitemap for Google Search Console.
 * - Includes only the homepage and the migrated pages from the source top-20 buying-keyword report.
 * - Broad programmatic keyword landings stay out until they have ranking evidence.
 * - Priorities: home 1.0, selected commercial pages 0.9, supporting ranked pages 0.8.
 */

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = getSiteUrl();

  const entries: MetadataRoute.Sitemap = [
    {
      url: base,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  for (const page of SOURCE_RANKED_PAGES) {
    entries.push({
      url: absoluteUrl(page.path),
      lastModified: now,
      changeFrequency: page.article ? "monthly" : "weekly",
      priority: page.cluster === "sports" || page.cluster === "uk_commercial" ? 0.9 : 0.8,
    });
  }

  return [...new Map(entries.map((entry) => [entry.url, entry])).values()];
}
