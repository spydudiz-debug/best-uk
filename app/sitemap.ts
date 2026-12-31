import type { MetadataRoute } from "next";
import type { LandingCluster } from "@/data/seo-landings/types";
import { getAllGuideSlugs } from "@/data/setup-guides";
import { getAllLandingSlugs, getLandingBySlug } from "@/data/seo-landings/registry";
import { SOURCE_RANKED_PAGES } from "@/data/seo-landings/source-ranked-pages";
import { absoluteUrl, getSiteUrl } from "@/lib/site-origin";

/**
 * Dynamic sitemap for Google Search Console.
 * - Legacy standalone blog posts stay excluded; source-ranked commercial article routes are included.
 * - New keyword landings auto-appear via registry slugs.
 * - Priorities: home 1.0, main service + reseller 0.9, location 0.8, other 0.7
 */

const MAIN_SERVICE_PRIORITY = 0.9;
const RESELLER_PRIORITY = 0.9;
const LOCATION_PRIORITY = 0.8;
const OTHER_PRIORITY = 0.7;

const LEGACY_REDIRECT_PATHS = new Set([
  "/free-trial",
  "/blog/guides/iptv-subscription",
  "/best-iptv-player",
  "/iptv-subscription",
  "/sports-iptv-uk",
  "/best-paid-iptv",
  "/live-football-streams",
  "/best-iptv",
  "/blog/guides/best-iptv-apps-for-firestick",
  "/best-iptv-apps",
  "/best-iptv-for-tivimate",
  "/uk-iptv-channel-list",
  "/blog/reviews/best-paid-iptv-services-2025",
  "/blog/guides/best-iptv-apps-for-android-tv",
  "/blog/reviews/best-iptv-providers-2025",
  "/best-iptv-for-firestick",
  "/iptv-reseller-uk",
  "/blog/guides/best-sports-iptv-for-uk-football-fans-2025-guide",
  "/best-iptv-for-firestick-uk",
  "/best-iptv-uk",
  "/watch-sky-sports-without-cable-uk",
  "/setup/how-to-setup-iptv-on-mag-device",
  "/iptv-m3u-playlist-guide",
]);

function landingPriority(cluster: LandingCluster): number {
  switch (cluster) {
    case "reseller":
      return RESELLER_PRIORITY;
    case "regional":
      return LOCATION_PRIORITY;
    case "legal":
    case "edu":
    case "brand":
    case "sports":
      return OTHER_PRIORITY;
    default:
      return MAIN_SERVICE_PRIORITY;
  }
}

function landingChangeFreq(cluster: LandingCluster): "weekly" | "monthly" {
  return cluster === "legal" || cluster === "edu" ? "monthly" : "weekly";
}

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
    {
      url: absoluteUrl("/setup-guide"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: MAIN_SERVICE_PRIORITY,
    },
  ];

  for (const slug of getAllGuideSlugs()) {
    entries.push({
      url: absoluteUrl(`/setup-guide/${slug}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: MAIN_SERVICE_PRIORITY,
    });
  }

  for (const slug of getAllLandingSlugs()) {
    if (LEGACY_REDIRECT_PATHS.has(`/${slug}`)) continue;
    const def = getLandingBySlug(slug);
    const cluster = def?.cluster ?? "core";
    const pr = landingPriority(cluster);
    entries.push({
      url: absoluteUrl(`/${slug}`),
      lastModified: now,
      changeFrequency: landingChangeFreq(cluster),
      priority: pr,
    });
  }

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
