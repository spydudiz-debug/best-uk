import type { Metadata } from "next";
import SetupGuideShell from "@/components/setup-guide/SetupGuideShell";
import SeoLandingPage from "@/components/seo-landing/SeoLandingPage";
import {
  buildSourceLandingContent,
  getSourceRankedPage,
  sourceRankedMetadata,
} from "@/data/seo-landings/source-ranked-pages";
import { absoluteUrl } from "@/lib/site-origin";

const page = getSourceRankedPage("/setup")!;

export const metadata: Metadata = sourceRankedMetadata(page);

export default function RankedSetupPage() {
  return (
    <SetupGuideShell maxWidthClass="max-w-3xl">
      <SeoLandingPage
        content={buildSourceLandingContent(page)}
        canonicalUrl={absoluteUrl(page.path)}
        relatedLinks={page.related}
      />
    </SetupGuideShell>
  );
}
