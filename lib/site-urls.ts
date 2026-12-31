/** VWatch store & marketing URLs (external). */
export const SITE_URLS = {
  freeTrial: "https://vwatch.live/index.php/store/trials",
  iptvSubscriptions: "https://vwatch.live/index.php/store/subscriptions",
  resellerPackages: "https://vwatch.live/index.php/store/reseller-packages",
} as const;

export const externalTabProps = {
  target: "_blank" as const,
  rel: "noopener noreferrer" as const,
};
