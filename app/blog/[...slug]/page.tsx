import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SetupGuideShell from "@/components/setup-guide/SetupGuideShell";
import IptvBoxes2026Article from "@/components/blog/IptvBoxes2026Article";
import ResellerUk2026Article from "@/components/blog/ResellerUk2026Article";
import SeoLandingPage from "@/components/seo-landing/SeoLandingPage";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog-posts";
import {
  buildSourceLandingContent,
  getSourceRankedPage,
  sourceRankedMetadata,
  SOURCE_RANKED_PAGES,
} from "@/data/seo-landings/source-ranked-pages";
import { absoluteUrl } from "@/lib/site-origin";
import { getSeoLandingImage } from "@/lib/seo-landing-images";

type PageProps = { params: Promise<{ slug: string[] }> };

function pathFor(parts: string[]) {
  return `/blog/${parts.join("/")}`;
}

export function generateStaticParams() {
  const existing = BLOG_POSTS.map((post) => ({ slug: [post.slug] }));
  const ranked = SOURCE_RANKED_PAGES
    .filter((page) => page.path.startsWith("/blog/") && page.path !== "/blog")
    .map((page) => ({ slug: page.path.replace(/^\/blog\//, "").split("/") }));
  return [...existing, ...ranked];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = pathFor(slug);
  const sourcePage = getSourceRankedPage(path);
  if (sourcePage) return sourceRankedMetadata(sourcePage);

  if (slug.length !== 1) return { title: "Blog" };
  const post = getBlogPostBySlug(slug[0]);
  if (!post) return { title: "Blog" };
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `/${path.replace(/^\//, "")}` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      url: absoluteUrl(path),
    },
  };
}

export default async function BlogPage({ params }: PageProps) {
  const { slug } = await params;
  const path = pathFor(slug);
  const sourcePage = getSourceRankedPage(path);
  if (sourcePage) {
    return (
      <SetupGuideShell maxWidthClass="max-w-3xl">
        <SeoLandingPage
          content={buildSourceLandingContent(sourcePage)}
          canonicalUrl={absoluteUrl(sourcePage.path)}
          relatedLinks={sourcePage.related}
          article
          heroImage={getSeoLandingImage(sourcePage.cluster, sourcePage.h1, sourcePage.keyword)}
        />
      </SetupGuideShell>
    );
  }

  if (slug.length !== 1) notFound();
  const post = getBlogPostBySlug(slug[0]);
  if (!post) notFound();

  return (
    <SetupGuideShell maxWidthClass="max-w-3xl">
      {slug[0] === "iptv-box-2026" && <IptvBoxes2026Article />}
      {slug[0] === "iptv-reseller-uk-2026" && <ResellerUk2026Article />}
    </SetupGuideShell>
  );
}
