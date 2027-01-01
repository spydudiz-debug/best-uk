import type { LandingBuiltContent } from "@/data/seo-landings/types";
import { SITE_URLS } from "@/lib/site-urls";
import { absoluteUrl } from "@/lib/site-origin";
import OrderFormTrigger from "@/components/order-form/OrderFormTrigger";
import Link from "next/link";
import Image from "next/image";
import type { SeoLandingImage } from "@/lib/seo-landing-images";

type Props = {
  content: LandingBuiltContent;
  /** Absolute canonical URL for this landing (JSON-LD + consistency). */
  canonicalUrl: string;
  relatedLinks?: { href: string; label: string }[];
  article?: boolean;
  heroImage?: SeoLandingImage;
};

export default function SeoLandingPage({
  content,
  canonicalUrl,
  relatedLinks = [],
  article = false,
  heroImage,
}: Props) {
  const faqMainEntity = content.faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  }));

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": article ? "BlogPosting" : "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        ...(article
          ? {
              headline: content.h1,
              articleSection: content.keyword,
              keywords: [content.keyword, content.h1].join(", "),
              author: { "@type": "Organization", name: "VWatch Editorial Team" },
              publisher: { "@type": "Organization", name: "VWatch" },
              mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
              articleBody: [
                content.shortAnswer,
                ...content.introParagraphs.slice(1),
                ...content.useCaseParagraphs,
              ].join("\n\n"),
            }
          : { name: content.h1 }),
        ...(heroImage ? { image: absoluteUrl(heroImage.src) } : {}),
        description: content.metaDescription,
        url: canonicalUrl,
        isPartOf: { "@type": "WebSite", name: "VWatch" },
      },
      {
        "@type": "Service",
        name: content.h1,
        description: content.metaDescription,
        serviceType: "IPTV streaming subscription",
        url: canonicalUrl,
        provider: {
          "@type": "Organization",
          name: "VWatch",
        },
        areaServed: {
          "@type": "Country",
          name: "United Kingdom",
        },
      },
      {
        "@type": "FAQPage",
        url: canonicalUrl,
        mainEntity: faqMainEntity,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: content.h1, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />

      <article itemScope itemType={article ? "https://schema.org/Article" : "https://schema.org/WebPage"}>
        <meta itemProp="name" content={content.h1} />
        <meta itemProp="description" content={content.metaDescription} />

        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-body-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="transition hover:text-accent-cyan">Home</Link></li>
            <li aria-hidden className="text-white/25">/</li>
            <li className="font-medium text-white/90">{content.h1}</li>
          </ol>
        </nav>

        <header className="border-b border-white/[0.06] pb-10">
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-[2.1rem]">
            {content.h1}
          </h1>
          <p className="mt-3 text-sm text-body-muted">Commercial guide · updated for 2026</p>
        </header>

        {heroImage && (
          <figure className="mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03]">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              width={1672}
              height={941}
              sizes="(max-width: 768px) 100vw, 768px"
              className="h-auto w-full"
            />
            <figcaption className="px-4 py-3 text-xs text-body-muted sm:px-5">
              {content.h1} visual guide
            </figcaption>
          </figure>
        )}

        <section
          className="mt-10 rounded-2xl border border-accent-cyan/20 bg-accent-cyan/[0.05] p-6 text-base leading-relaxed text-body sm:p-8"
          aria-labelledby="quick-answer-heading"
        >
          <h2 id="quick-answer-heading" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Quick answer
          </h2>
          <p className="mt-3">{content.shortAnswer}</p>
        </section>

        <section className="mt-10 space-y-5 text-base leading-relaxed text-body" aria-labelledby="intro-heading">
          <h2 id="intro-heading" className="sr-only">
            Introduction
          </h2>
          {content.introParagraphs.slice(1).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>

        <section className="mt-14" aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Features &amp; benefits
          </h2>
          <ul className="mt-8 space-y-8">
            {content.featureItems.map((f) => (
              <li key={f.title} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6">
                <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-3 text-body">{f.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14" aria-labelledby="use-cases-heading">
          <h2 id="use-cases-heading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Use cases
          </h2>
          <div className="mt-8 space-y-6 text-body">
            {content.useCaseParagraphs.map((p, i) => (
              <p key={i} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </section>

        {relatedLinks.length > 0 && (
          <section className="mt-14 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-8" aria-labelledby="related-heading">
            <h2 id="related-heading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Continue with a related guide
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-xl border border-white/[0.08] bg-slate-950/40 px-4 py-3 text-sm font-semibold text-accent-cyan transition hover:border-accent-cyan/40 hover:bg-white/[0.05]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-14" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            FAQ
          </h2>
          <div className="mt-8 space-y-3">
            {content.faq.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 transition hover:border-white/15"
              >
                <summary className="cursor-pointer list-none font-semibold text-white [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-3">
                    {item.q}
                    <span className="text-accent-cyan transition group-open:rotate-180" aria-hidden>
                      ▼
                    </span>
                  </span>
                </summary>
                <p className="mt-3 border-t border-white/[0.06] pt-3 text-sm leading-relaxed text-body">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          className="mt-16 rounded-2xl border border-accent-cyan/25 bg-gradient-to-br from-accent-cyan/[0.08] to-slate-900/90 p-8 text-center sm:p-10"
          aria-labelledby="cta-heading"
        >
          <h2 id="cta-heading" className="text-2xl font-bold text-white sm:text-3xl">
            Start with VWatch
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-body">
            Try the service on your own devices, then pick a plan that matches your screens. Transparent renewals,
            UK-friendly support, and straightforward setup.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <OrderFormTrigger
              href={SITE_URLS.iptvSubscriptions}
              planKey="annual"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-cta px-8 py-3.5 text-sm font-semibold text-[#020617] shadow-glow ring-1 ring-white/10 transition hover:brightness-110"
            >
              Get IPTV Subscription
            </OrderFormTrigger>
            <OrderFormTrigger
              href={SITE_URLS.freeTrial}
              planKey="trial"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-8 py-3.5 text-sm font-semibold text-white transition hover:border-accent-cyan/40 hover:bg-white/[0.09]"
            >
              Get IPTV Free Trial
            </OrderFormTrigger>
          </div>
        </section>
      </article>
    </>
  );
}
