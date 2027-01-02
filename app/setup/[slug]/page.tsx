import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SetupGuideShell from "@/components/setup-guide/SetupGuideShell";
import SeoLandingPage from "@/components/seo-landing/SeoLandingPage";
import {
  buildSourceLandingContent,
  getSourceRankedPage,
  sourceRankedMetadata,
  SOURCE_RANKED_PAGES,
} from "@/data/seo-landings/source-ranked-pages";
import { absoluteUrl } from "@/lib/site-origin";
import { getSeoLandingImage } from "@/lib/seo-landing-images";

type PageProps = { params: Promise<{ slug: string }> };

const setupPages = SOURCE_RANKED_PAGES.filter((page) => page.path.startsWith("/setup/") && page.path.split("/").filter(Boolean).length === 2);

export function generateStaticParams() {
  return setupPages.map((page) => ({ slug: page.path.split("/").at(-1) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSourceRankedPage(`/setup/${slug}`);
  return page ? sourceRankedMetadata(page) : { title: "IPTV Setup Guide" };
}

export default async function RankedSetupDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getSourceRankedPage(`/setup/${slug}`);
  if (!page) notFound();

  return (
    <SetupGuideShell maxWidthClass="max-w-3xl">
      <SeoLandingPage
        content={buildSourceLandingContent(page)}
        canonicalUrl={absoluteUrl(page.path)}
        relatedLinks={page.related}
        heroImage={getSeoLandingImage(page.cluster, page.h1, page.keyword)}
      />
    </SetupGuideShell>
  );
}
