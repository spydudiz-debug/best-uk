import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [
      {
        source: "/blog/best-iptv-boxes-2026",
        destination: "/blog/iptv-box-2026",
        permanent: true,
      },
      // Preserve the source site's migrated buying URLs from the attached GSC report.
      { source: "/free-trial", destination: "/free-iptv-trial", permanent: true },
      { source: "/blog/guides/iptv-subscription", destination: "/blog/guides/iptv-subscription-prices-uk", permanent: true },
      { source: "/best-iptv-player", destination: "/iptv-player-uk", permanent: true },
      { source: "/iptv-subscription", destination: "/buy-iptv-subscription", permanent: true },
      { source: "/sports-iptv-uk", destination: "/sports-iptv-subscription", permanent: true },
      { source: "/best-paid-iptv", destination: "/paid-iptv-uk", permanent: true },
      { source: "/live-football-streams", destination: "/football-live-stream", permanent: true },
      { source: "/best-iptv", destination: "/top-iptv-services-uk", permanent: true },
      { source: "/blog/guides/best-iptv-apps-for-firestick", destination: "/blog/guides/firestick-iptv-apps", permanent: true },
      { source: "/best-iptv-apps", destination: "/iptv-apps", permanent: true },
      { source: "/best-iptv-for-tivimate", destination: "/tivimate-iptv", permanent: true },
      { source: "/uk-iptv-channel-list", destination: "/channel-list-uk", permanent: true },
      { source: "/blog/reviews/best-paid-iptv-services-2025", destination: "/blog/reviews/paid-iptv-services", permanent: true },
      { source: "/blog/guides/best-iptv-apps-for-android-tv", destination: "/blog/guides/android-tv-iptv-apps", permanent: true },
      { source: "/blog/reviews/best-iptv-providers-2025", destination: "/blog/reviews/iptv-providers", permanent: true },
      { source: "/best-iptv-for-firestick", destination: "/firestick-iptv", permanent: true },
      { source: "/iptv-reseller-uk", destination: "/reseller", permanent: true },
      { source: "/blog/guides/best-sports-iptv-for-uk-football-fans-2025-guide", destination: "/blog/guides/iptv-for-football-fans", permanent: true },
      { source: "/best-iptv-for-firestick-uk", destination: "/firestick-iptv-uk", permanent: true },
      { source: "/best-iptv-uk", destination: "/top-iptv-services-uk", permanent: true },
      { source: "/watch-sky-sports-without-cable-uk", destination: "/sports-iptv-subscription", permanent: true },
      { source: "/setup/how-to-setup-iptv-on-mag-device", destination: "/setup/mag-box", permanent: true },
      { source: "/iptv-m3u-playlist-guide", destination: "/m3u-playlist-guide", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/wikipedia/commons/**",
      },
    ],
  },
};

export default nextConfig;
