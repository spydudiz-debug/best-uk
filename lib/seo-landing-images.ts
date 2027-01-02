import type { LandingCluster } from "@/data/seo-landings/types";

export type SeoLandingImage = {
  src: string;
  alt: string;
};

const IMAGE_BY_CLUSTER: Record<LandingCluster, { src: string; description: string }> = {
  core: {
    src: "/seo/vwatch-iptv-subscription-uk.png",
    description: "a modern living-room TV streaming setup",
  },
  formats: {
    src: "/seo/vwatch-iptv-apps-firestick-uk.png",
    description: "IPTV apps and streaming devices arranged around a TV",
  },
  subscription: {
    src: "/seo/vwatch-iptv-subscription-uk.png",
    description: "a modern living-room TV streaming setup",
  },
  devices: {
    src: "/seo/vwatch-iptv-apps-firestick-uk.png",
    description: "IPTV apps and streaming devices arranged around a TV",
  },
  apps: {
    src: "/seo/vwatch-iptv-apps-firestick-uk.png",
    description: "IPTV apps and streaming devices arranged around a TV",
  },
  xtream: {
    src: "/seo/vwatch-iptv-apps-firestick-uk.png",
    description: "IPTV apps and streaming devices arranged around a TV",
  },
  reseller: {
    src: "/seo/vwatch-iptv-reseller-uk.png",
    description: "a professional IPTV subscription management dashboard",
  },
  sports: {
    src: "/seo/vwatch-sports-iptv-subscription-uk.png",
    description: "live football and sports streaming on a UK living-room TV",
  },
  regional: {
    src: "/seo/vwatch-iptv-subscription-uk.png",
    description: "a modern living-room TV streaming setup",
  },
  quality: {
    src: "/seo/vwatch-iptv-subscription-uk.png",
    description: "a modern living-room TV streaming setup",
  },
  legal: {
    src: "/seo/vwatch-iptv-subscription-uk.png",
    description: "a modern living-room TV streaming setup",
  },
  streaming_tv: {
    src: "/seo/vwatch-iptv-subscription-uk.png",
    description: "a modern living-room TV streaming setup",
  },
  edu: {
    src: "/seo/vwatch-iptv-apps-firestick-uk.png",
    description: "IPTV apps and streaming devices arranged around a TV",
  },
  uk_commercial: {
    src: "/seo/vwatch-iptv-subscription-uk.png",
    description: "a modern living-room TV streaming setup",
  },
  brand: {
    src: "/seo/vwatch-iptv-subscription-uk.png",
    description: "a modern living-room TV streaming setup",
  },
};

export function getSeoLandingImage(cluster: LandingCluster, h1: string, keyword: string): SeoLandingImage {
  const image = IMAGE_BY_CLUSTER[cluster];
  return {
    src: image.src,
    alt: `${keyword} — ${h1}: ${image.description}`,
  };
}
