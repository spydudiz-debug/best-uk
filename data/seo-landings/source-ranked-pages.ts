import type { Metadata } from "next";
import type { LandingCluster, LandingDefinition } from "./types";
import { buildLandingContent } from "./build-landing-copy";
import { absoluteUrl } from "@/lib/site-origin";
import { getSeoLandingImage } from "@/lib/seo-landing-images";

export type SourceRankedPage = {
  path: string;
  keyword: string;
  h1: string;
  title: string;
  description: string;
  cluster: LandingCluster;
  related: { href: string; label: string }[];
  article?: boolean;
};

const plans = { href: "/iptv-subscription-uk-plans", label: "Get IPTV Subscription Plans UK" };
const best = { href: "/top-iptv-services-uk", label: "Compare Best IPTV Services UK" };
const sports = { href: "/sports-iptv-subscription", label: "Get Sports IPTV UK" };
const trial = { href: "/iptv-free-trial-uk", label: "Get IPTV Free Trial UK" };
const firestick = { href: "/firestick-iptv-uk", label: "Get IPTV for Firestick UK" };
const apps = { href: "/iptv-apps", label: "Best IPTV apps" };
const player = { href: "/iptv-player-uk", label: "Best IPTV player" };

/**
 * URL and intent parity for the buying pages that reached the source site's
 * Google top 20. Paths come from the attached Search Console workbook's
 * “Address now” column, with the unchanged source URLs retained.
 */
export const SOURCE_RANKED_PAGES: SourceRankedPage[] = [
  {
    path: "/free-iptv-trial",
    keyword: "IPTV Free Trial UK",
    h1: "Get an IPTV Free Trial UK",
    title: "IPTV Free Trial UK – Test Before You Buy | VWatch",
    description: "Get an IPTV free trial in the UK. Test live TV, sports, apps and support on your own device before choosing a VWatch subscription.",
    cluster: "subscription",
    related: [trial, plans, player],
  },
  {
    path: "/blog/guides/iptv-subscription-prices-uk",
    keyword: "IPTV Subscription",
    h1: "IPTV Subscription Prices UK",
    title: "What Is an IPTV Subscription and What Do You Get?",
    description: "How an IPTV subscription works, what it costs in the UK, and what to check before you pay. Plans, devices and free trials explained.",
    cluster: "subscription",
    related: [plans, best, trial],
    article: true,
  },
  {
    path: "/iptv-player-uk",
    keyword: "Best IPTV Player for Firestick",
    h1: "Best IPTV Player for Firestick & Android",
    title: "Best IPTV Player for Firestick & Android (2026)",
    description: "Compare IPTV players for Firestick and Android: login formats, EPG quality, playback controls and the setup details that matter in the UK.",
    cluster: "apps",
    related: [firestick, apps, { href: "/tivimate-iptv", label: "Best IPTV for TiviMate" }],
  },
  {
    path: "/blog/guides/best-iptv-reseller-plans-uk",
    keyword: "IPTV Reseller UK",
    h1: "Best IPTV Reseller Plans UK",
    title: "IPTV Reseller UK: Best Reseller Plans Compared (2026)",
    description: "Compare IPTV reseller UK plans, panels, credit prices, sub-resellers and support. Use this checklist before you start reselling.",
    cluster: "reseller",
    related: [{ href: "/reseller", label: "Get IPTV Reseller Panel UK" }, plans, { href: "/setup", label: "IPTV setup guide" }],
    article: true,
  },
  {
    path: "/best-iptv-subscription",
    keyword: "Buy IPTV UK",
    h1: "Best IPTV Subscription UK",
    title: "Best IPTV Subscription UK (2026): Plans from £14.99",
    description: "Find the best IPTV subscription for UK viewers, with flexible plans, setup help on every device and a free trial before you pay.",
    cluster: "uk_commercial",
    related: [{ href: "/iptv-subscription-uk-plans", label: "Get Best IPTV Subscription UK" }, trial, best],
  },
  {
    path: "/iptv-free-trial-uk",
    keyword: "IPTV Trial UK",
    h1: "IPTV Free Trial UK",
    title: "IPTV Free Trial Checklist: What to Test Before You Buy",
    description: "Got an IPTV trial? Test peak-time picture, your device, films on demand and support replies before you choose a subscription.",
    cluster: "subscription",
    related: [trial, plans, firestick],
  },
  {
    path: "/buy-iptv-subscription",
    keyword: "IPTV Subscription UK",
    h1: "Buy IPTV Subscription UK",
    title: "IPTV Subscription UK – Plans, Free Trial First",
    description: "Compare IPTV subscription options for UK sports and entertainment, then test the service on your own device before paying.",
    cluster: "uk_commercial",
    related: [plans, best, trial],
  },
  {
    path: "/sports-iptv-subscription",
    keyword: "IPTV with Sports Channels UK",
    h1: "Sports IPTV Subscription UK",
    title: "Sports IPTV UK | Live Sport & TNT Sports | VWatch",
    description: "Sports IPTV for UK viewers: live sport, TNT Sports, 4K channels and practical advice on latency, devices and peak-time reliability.",
    cluster: "sports",
    related: [best, plans, { href: "/football-live-stream", label: "Live football streams UK" }],
  },
  {
    path: "/paid-iptv-uk",
    keyword: "Paid IPTV UK",
    h1: "Paid IPTV UK Subscription",
    title: "Best Paid IPTV UK 2026 – Paid vs Free IPTV Compared",
    description: "Learn what to check in a paid IPTV service in the UK, including plans, supported devices, support quality and safer buying decisions.",
    cluster: "subscription",
    related: [plans, trial, { href: "/blog/reviews/paid-iptv-services", label: "Paid IPTV services review" }],
  },
  {
    path: "/football-live-stream",
    keyword: "Live Football Streams UK",
    h1: "Live Football Streams UK",
    title: "Live Football Streams UK: How to Watch Matches Online",
    description: "A practical guide to watching live football online in the UK, including device setup, stream quality, timing and lawful provider checks.",
    cluster: "sports",
    related: [sports, { href: "/blog/guides/iptv-for-football-fans", label: "IPTV for UK football fans" }, best],
  },
  {
    path: "/top-iptv-services-uk",
    keyword: "Best IPTV Service in UK",
    h1: "Top IPTV Services UK",
    title: "Best IPTV UK (2026): How to Compare Services",
    description: "Compare what makes a strong IPTV service for UK homes: sports coverage, live TV, Firestick and Smart TV support, reliability and fair pricing.",
    cluster: "uk_commercial",
    related: [plans, sports, { href: "/iptv-premium-uk", label: "Get Premium IPTV UK" }],
  },
  {
    path: "/blog/guides/firestick-iptv-apps",
    keyword: "Best IPTV App for Firestick",
    h1: "Best IPTV Apps for Firestick",
    title: "Best IPTV Apps for Firestick: TiviMate, Smarters & More",
    description: "Discover the best IPTV apps for Firestick, including login formats, EPG support, playback controls and setup tips for live TV and sports.",
    cluster: "apps",
    related: [firestick, player, { href: "/blog/guides/android-tv-iptv-apps", label: "IPTV apps for Android TV" }],
    article: true,
  },
  {
    path: "/setup",
    keyword: "Best IPTV",
    h1: "IPTV Setup Guide UK",
    title: "Best IPTV Setup Guide: Devices, Apps and First Steps",
    description: "Start with the best IPTV setup for Firestick, Smart TV, Android TV and mobile. Choose a device guide and test playback before you commit.",
    cluster: "edu",
    related: [firestick, apps, trial],
  },
  {
    path: "/iptv-apps",
    keyword: "Best IPTV Apps",
    h1: "Best IPTV Apps UK",
    title: "Best IPTV Apps for UK Viewers (2026)",
    description: "Compare IPTV apps for Firestick, Smart TV and Android: setup, EPG, playlist support and the features that make everyday viewing easier.",
    cluster: "apps",
    related: [player, { href: "/blog/guides/firestick-iptv-apps", label: "Firestick IPTV apps guide" }, { href: "/blog/guides/android-tv-iptv-apps", label: "Android TV IPTV apps" }],
  },
  {
    path: "/reseller",
    keyword: "Best IPTV Reseller UK",
    h1: "IPTV Reseller UK",
    title: "IPTV Reseller Panel UK 2026 – Start With a Practical Plan",
    description: "Learn how an IPTV reseller panel works in the UK, how credits map to subscriptions, and what to check before you buy reseller access.",
    cluster: "reseller",
    related: [{ href: "/blog/guides/best-iptv-reseller-plans-uk", label: "Compare IPTV reseller plans UK" }, plans, { href: "/blog/guides/iptv-subscription-prices-uk", label: "IPTV subscription guide" }],
  },
  {
    path: "/tivimate-iptv",
    keyword: "Best IPTV for TiviMate",
    h1: "Best IPTV for TiviMate",
    title: "Best IPTV for TiviMate (2026): Xtream Codes, EPG & Playlist",
    description: "Set up IPTV in TiviMate with the right Xtream Codes or M3U details, a working EPG and a steady playback path for UK sport.",
    cluster: "apps",
    related: [player, firestick, { href: "/setup", label: "IPTV setup guide" }],
  },
  {
    path: "/channel-list-uk",
    keyword: "UK Sports IPTV Channel List",
    h1: "UK IPTV Channel List",
    title: "UK IPTV Channel List: Sports, Movies & Entertainment",
    description: "Explore a UK IPTV channel list guide covering sports, movies, entertainment, kids and international categories, plus what to verify before subscribing.",
    cluster: "streaming_tv",
    related: [sports, { href: "/best-iptv-subscription", label: "Get Best IPTV Subscription UK" }, trial],
  },
  {
    path: "/iptv-premium-uk",
    keyword: "Premium IPTV Subscription UK",
    h1: "Premium IPTV Subscription UK",
    title: "Premium IPTV UK | Premium IPTV Subscription with 4K Streaming",
    description: "Compare premium IPTV subscription features in the UK, including 4K playback, sports coverage, device support and support before you pay.",
    cluster: "uk_commercial",
    related: [plans, sports, best],
  },
  {
    path: "/blog/reviews/paid-iptv-services",
    keyword: "Paid IPTV",
    h1: "Best Paid IPTV Services UK",
    title: "Best Paid IPTV Services: What to Look For",
    description: "Compare paid IPTV services in the UK: premium features, paid versus free risks, provider checks and the questions to ask before buying.",
    cluster: "subscription",
    related: [{ href: "/paid-iptv-uk", label: "Get Paid IPTV UK" }, plans, trial],
    article: true,
  },
  {
    path: "/blog/guides/android-tv-iptv-apps",
    keyword: "Best IPTV Player for Android",
    h1: "Best IPTV Apps for Android TV",
    title: "Choosing an IPTV App for Android TV",
    description: "Discover IPTV apps for Android TV, including IPTV Smarters, TiviMate and XCIPTV, and learn which players suit Android TV boxes and smart TVs.",
    cluster: "apps",
    related: [apps, player, { href: "/iptv-for-firestick-uk", label: "IPTV for Firestick UK" }],
    article: true,
  },
  {
    path: "/blog/reviews/iptv-providers",
    keyword: "Best IPTV Providers 2026",
    h1: "Best IPTV Providers UK 2026",
    title: "IPTV Providers Reviewed for 2026: How Services Compare",
    description: "Compare IPTV providers for 2026 by pricing, features, reliability, support, device compatibility and sports coverage.",
    cluster: "uk_commercial",
    related: [best, plans, sports],
    article: true,
  },
  {
    path: "/firestick-iptv",
    keyword: "Best IPTV for Firestick",
    h1: "Best IPTV for Firestick UK",
    title: "Best IPTV for Firestick (2026): Apps, Setup & Streaming Tips",
    description: "Choose an IPTV service for Firestick by checking app support, setup, playback stability and the features you actually use at home.",
    cluster: "devices",
    related: [firestick, { href: "/blog/guides/firestick-iptv-apps", label: "Firestick IPTV apps" }, trial],
  },
  {
    path: "/blog/reviews",
    keyword: "IPTV Channels Review",
    h1: "IPTV Reviews UK",
    title: "IPTV Reviews: Channels, Apps and Subscription Checks",
    description: "Read practical IPTV reviews covering channels, apps, subscription value, reliability and the checks that help UK viewers choose carefully.",
    cluster: "edu",
    related: [{ href: "/blog/reviews/iptv-providers", label: "IPTV providers reviewed" }, { href: "/blog/reviews/paid-iptv-services", label: "Paid IPTV services" }, best],
    article: true,
  },
  {
    path: "/blog/guides/iptv-for-football-fans",
    keyword: "Best IPTV for Football",
    h1: "Best Sports IPTV for Football Fans UK",
    title: "Sports IPTV for UK Football Fans: What to Look For",
    description: "A guide to sports IPTV for UK football fans, including leagues, devices, pricing, stream quality and legal considerations.",
    cluster: "sports",
    related: [sports, { href: "/football-live-stream", label: "Live football streams" }, plans],
    article: true,
  },
  {
    path: "/firestick-iptv-uk",
    keyword: "IPTV Subscription Firestick",
    h1: "IPTV Subscription for Firestick UK",
    title: "Best IPTV for Firestick UK (2026): Which Stick, App & Setup",
    description: "IPTV on an Amazon Firestick in the UK: choose the stick, app and setup path, then test playback before you commit to a subscription.",
    cluster: "devices",
    related: [firestick, { href: "/iptv-player-uk", label: "Best IPTV player" }, trial],
  },
  {
    path: "/setup/how-to-install-iptv-on-firestick",
    keyword: "Best IPTV 2026",
    h1: "How to Install IPTV on Firestick",
    title: "How to Install IPTV on Firestick: Step-by-Step UK Guide",
    description: "Install IPTV on Firestick step by step, add your Xtream Codes or M3U details, and troubleshoot the common playback issues.",
    cluster: "devices",
    related: [firestick, { href: "/blog/guides/firestick-iptv-apps", label: "Firestick IPTV apps" }, trial],
  },
  {
    path: "/iptv-uk",
    keyword: "Pay Per View IPTV",
    h1: "IPTV UK Subscription",
    title: "IPTV UK: Live Sport and TV Streaming",
    description: "IPTV UK subscriptions explained: plans, supported devices and setup help, so you can find a service that suits your viewing routine.",
    cluster: "uk_commercial",
    related: [plans, sports, best],
  },
  {
    path: "/iptv-subscription-uk-plans",
    keyword: "Buy IPTV Subscription UK",
    h1: "IPTV Subscription Plans UK",
    title: "Compare IPTV Plans UK – Sport, Family & Multi-Screen",
    description: "Compare IPTV plans for UK viewers by duration, screens, sports coverage, devices and support before choosing a subscription.",
    cluster: "uk_commercial",
    related: [best, sports, trial],
  },
  {
    path: "/setup/mag-box",
    keyword: "Best IPTV Server for MAG 254",
    h1: "IPTV on MAG Box UK",
    title: "How to Set Up IPTV on a MAG Box: UK Portal URL Guide",
    description: "Set up IPTV on a MAG 254, 256 or 322 box: enter a portal URL, reboot, sign in and check that your UK subscription supports MAG devices.",
    cluster: "devices",
    related: [{ href: "/setup", label: "IPTV setup guide" }, plans, sports],
  },
  {
    path: "/m3u-playlist-guide",
    keyword: "M3U Subscription",
    h1: "M3U IPTV Subscription Guide",
    title: "M3U Playlist for IPTV: How to Add It to Any App (UK)",
    description: "Learn what an M3U playlist is, where to add it, how it differs from Xtream Codes and what to check when channels do not load.",
    cluster: "formats",
    related: [player, apps, { href: "/setup", label: "IPTV setup guide" }],
  },
];

const BY_PATH = new Map(SOURCE_RANKED_PAGES.map((page) => [page.path, page]));
const BY_SLUG = new Map(
  SOURCE_RANKED_PAGES
    .filter((page) => page.path.split("/").filter(Boolean).length === 1)
    .map((page) => [page.path.slice(1), page]),
);

export function getSourceRankedPage(path: string): SourceRankedPage | undefined {
  const normalized = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  return BY_PATH.get(normalized);
}

export function getSourceRankedPageBySlug(slug: string): SourceRankedPage | undefined {
  return BY_SLUG.get(slug);
}

export function getSourceRankedSingleSlugs(): string[] {
  return [...BY_SLUG.keys()];
}

export function buildSourceLandingContent(page: SourceRankedPage) {
  const definition: LandingDefinition = {
    keyword: page.keyword,
    slug: page.path.replace(/^\//, "").replaceAll("/", "-") || "home",
    cluster: page.cluster,
  };
  const content = buildLandingContent(definition);
  return {
    ...content,
    metaTitle: page.title,
    metaDescription: page.description,
    h1: page.h1,
  };
}

export function sourceRankedMetadata(page: SourceRankedPage): Metadata {
  const canonical = absoluteUrl(page.path);
  const image = getSeoLandingImage(page.cluster, page.h1, page.keyword);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    robots: { index: true, follow: true },
    openGraph: {
      title: page.title,
      description: page.description,
      type: page.article ? "article" : "website",
      url: canonical,
      siteName: "VWatch",
      images: [{ url: absoluteUrl(image.src), alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [absoluteUrl(image.src)],
    },
  };
}
