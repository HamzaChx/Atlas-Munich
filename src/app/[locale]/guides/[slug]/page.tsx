import { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { GuideFaqEntry, ReadingProgress, ShareButton } from "@/components/shared";
import { GuideExperience } from "@/components/guides/detail/GuideExperience";
import { MovedSections } from "@/components/shared/MovedSections";
import { GuideAsk } from "@/components/shared/GuideAsk";
import { personaForCategory } from "@/lib/guide-personas";
import { firstSentence } from "@/lib/text";
import {
  guides,
  getChildGuides,
  getGuideBySlug,
  getMovedSections,
  getRelatedGuides,
} from "@/data/guides";
import { localizeGuide, localizeGuides } from "@/data/guides-i18n";
import { getCategoryByKey } from "@/data/categories";
import { categoryHref } from "@/data/hubs";
import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { cn } from "@/lib/utils";
import { BASE_URL, localizedUrl, alternatesFor } from "@/lib/urls";
import { OG_LOCALE } from "@/lib/metadata";
import type { Locale } from "@/i18n/routing";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return { title: "Guide Not Found" };
  }

  // The overlay has to be applied here too. Without it the French and German
  // pages carried English titles and descriptions, which is what a crawler and
  // a link preview both read first.
  const localized = await localizeGuide(guide, locale);
  const category = getCategoryByKey(guide.categoryKey);
  const path = `/guides/${guide.slug}`;
  const title = localized.metaTitle ?? localized.title;

  return {
    title,
    description: localized.summary,
    alternates: alternatesFor(locale, path),
    keywords: [
      ...guide.tags,
      guide.categoryKey.replace(/-/g, " "),
      "Munich guide",
      "Atlas Munich",
      ...(category ? [category.title] : []),
    ],
    openGraph: {
      title: `${title} | Atlas Munich`,
      description: localized.summary,
      type: "article",
      siteName: "Atlas Munich",
      locale: OG_LOCALE[locale as Locale],
      url: localizedUrl(locale, path),
      publishedTime: guide.lastUpdated,
      authors: guide.author ? [guide.author] : ["Atlas Munich Team"],
      tags: guide.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Atlas Munich`,
      description: localized.summary,
    },
  };
}

const founderLink =
  "font-semibold text-zinc-900 underline decoration-current/30 underline-offset-4";

const blockTitle = "display-section text-zinc-900";

/** One link per row, for the official pages and for the guides to read next. */
const rowLink =
  "group flex items-start justify-between gap-6 rounded-md py-4 outline-none print:block focus-visible:ring-2 focus-visible:ring-zellige";
const rowTitle = "block text-lg font-semibold leading-snug text-zinc-900 group-hover:text-zellige";
const rowText = "mt-1 block text-pretty text-base leading-normal text-zinc-600";

export default async function GuidePage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  /* Three scoped namespaces rather than a `messages/${locale}.json` import.
     The template-literal import matched all three locale files, so every one
     of them (~150 KB each) was pulled into this route's bundle to read a
     handful of nav and guidePage strings. */
  const t = await getTranslations("guidePage");
  const tNav = await getTranslations("nav");
  const tCategories = await getTranslations("categories");

  const category = getCategoryByKey(guide.categoryKey);
  // The assistant who owns this topic takes the questions left at the end.
  const persona = personaForCategory(guide.categoryKey);

  const localizedGuide = await localizeGuide(guide, locale);
  // The related-guide cards at the foot of the page need the overlay too.
  const relatedGuides = await localizeGuides(getRelatedGuides(guide), locale);

  // An overview has no sections: it leads to the tasks under it.
  const tasks = await localizeGuides(getChildGuides(guide.slug), locale);
  const parent = guide.parent ? getGuideBySlug(guide.parent) : undefined;
  const localizedParent = parent && (await localizeGuide(parent, locale));

  const localizedCategoryTitle = category
    ? tCategories(`${category.key}.title`)
    : guide.categoryKey;

  const breadcrumbs = [
    { label: tNav("guides"), href: "/guides" },
    { label: localizedCategoryTitle, href: categoryHref(guide.categoryKey) },
    ...(localizedParent
      ? [{ label: localizedParent.title, href: `/guides/${localizedParent.slug}` }]
      : []),
    { label: localizedGuide.title },
  ];
  /* Locale-aware, so the French page does not declare the English URL as its
     own main entity. */
  const guideUrl = localizedUrl(locale, `/guides/${guide.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${guideUrl}#article`,
        headline: localizedGuide.metaTitle ?? localizedGuide.title,
        description: localizedGuide.summary,
        datePublished: guide.lastUpdated,
        dateModified: guide.lastUpdated,
        inLanguage: locale,
        articleSection: localizedCategoryTitle,
        author: guide.author
          ? { "@type": "Person", name: guide.author }
          : [{ "@id": `${BASE_URL}/#hamza-chaouki` }, { "@id": `${BASE_URL}/#mohamed-nejjar` }],
        publisher: { "@id": `${BASE_URL}/#organization` },
        mainEntityOfPage: guideUrl,
        isBasedOn: guide.primarySource.url,
        // The per-guide OG route already renders this; the Article schema was
        // the one place not pointing at it.
        image: `${guideUrl}/opengraph-image`,
      },
      /* The guide's own questions were rendered but never marked up. */
      ...(localizedGuide.faqs?.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: localizedGuide.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          ...breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            // Visible crumbs may open a topic via the hash; the schema wants
            // the page itself.
            item: crumb.href ? localizedUrl(locale, crumb.href.split("#")[0]) : guideUrl,
          })),
        ],
      },
    ],
  };

  const resources = localizedGuide.resources ?? [];
  const faqs = localizedGuide.faqs ?? [];

  return (
    <div className="min-h-screen bg-ground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress guideSlug={guide.slug} />
      {tasks.length > 0 && <MovedSections moved={getMovedSections(guide.slug)} />}

      <div className="page-shell max-w-[54rem]! pb-12 pt-5 sm:pb-16 sm:pt-8">
        <article className="min-w-0">
          <GuideExperience guide={localizedGuide} tasks={tasks} />
          {persona && localizedGuide.sections.length > 0 && (
            <GuideAsk
              className="mt-10 sm:mt-12"
              persona={persona}
              title={t("ask.title")}
              label={t("ask.action", { name: persona.name })}
              question={t("ask.question", { guide: localizedGuide.title })}
            />
          )}

          {faqs.length > 0 && (
            <section className="mt-12 sm:mt-16">
              <h2 className={cn(blockTitle, "mb-5")}>{t("frequentlyAsked")}</h2>
              <GuideFaqEntry faqs={faqs} />
            </section>
          )}

          {resources.length > 0 && (
            <section className="mt-12 sm:mt-16">
              <h2 className={cn(blockTitle, "mb-3")}>{t("helpfulResources")}</h2>
              <ul className="divide-y divide-border">
                {resources.map((resource) => (
                  <li key={resource.id}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={rowLink}
                    >
                      <span className="min-w-0">
                        <span className={rowTitle}>{resource.title}</span>
                        {resource.description && (
                          <span className={rowText}>{resource.description}</span>
                        )}
                      </span>
                      <ArrowUpRightIcon
                        className="mt-1 size-5 shrink-0 text-zellige"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {relatedGuides.length > 0 && (
            <section className="no-print mt-12 sm:mt-16">
              <h2 className={cn(blockTitle, "mb-3")}>{t("continueLearning")}</h2>
              <ul className="divide-y divide-border">
                {relatedGuides.slice(0, 3).map((related) => (
                  <li key={related.slug}>
                    <Link href={`/guides/${related.slug}`} className={rowLink}>
                      <span className="min-w-0">
                        <span className={rowTitle}>{related.title}</span>
                        <span className={rowText}>{firstSentence(related.summary)}</span>
                      </span>
                      <ArrowRightIcon
                        className="mt-1 size-5 shrink-0 text-zellige"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-border pt-6">
            <p className="text-[0.9375rem] text-zinc-600">
              {t.rich("maintainedBy", {
                hamza: (chunks) => (
                  <a
                    href="https://hamzachaouki.com/"
                    target="_blank"
                    rel="noopener"
                    className={founderLink}
                  >
                    {chunks}
                  </a>
                ),
                mohamed: (chunks) => (
                  <a
                    href="https://mohamednejjar.com/"
                    target="_blank"
                    rel="noopener"
                    className={founderLink}
                  >
                    {chunks}
                  </a>
                ),
              })}
            </p>
            <ShareButton
              size="default"
              text={t("shareThisGuide")}
              className="no-print shadow-none"
            />
          </div>
        </article>
      </div>
    </div>
  );
}
