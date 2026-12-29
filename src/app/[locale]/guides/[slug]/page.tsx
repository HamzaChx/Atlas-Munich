import { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import {
  Breadcrumbs,
  TableOfContents,
  GuideFaqEntry,
  ShareButton,
  ReadingProgress,
} from "@/components/shared";
import { GuideFreshness } from "@/components/shared/GuideFreshness";
import { GuideDossier } from "@/components/shared/GuideDossier";
import { GuideInlineMarkdown, GuideMarkdown } from "@/components/shared/GuideMarkdown";
import { GuideUpdates } from "@/components/shared/GuideUpdates";
import { GuideTasks } from "@/components/shared/GuideTasks";
import { MovedSections } from "@/components/shared/MovedSections";
import { GuideAsk } from "@/components/shared/GuideAsk";
import Image from "next/image";
import { GUIDE_ART } from "@/lib/category-accents";
import { personaForCategory } from "@/lib/guide-personas";
import { freshnessAt } from "@/lib/date";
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
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CaretDownIcon,
  WarningIcon,
} from "@phosphor-icons/react/dist/ssr";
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

/** The page is one column of blocks; a hairline and the same air part them. */
const block =
  "mt-10 border-t border-border pt-10 first:mt-0 first:border-t-0 first:pt-0 sm:mt-12 sm:pt-12";

const blockTitle = "display-section text-zinc-900";

/** One link per row, for the official pages and for the guides to read next. */
const rowLink =
  "group flex items-start justify-between gap-6 rounded-md py-4 outline-none print:block focus-visible:ring-2 focus-visible:ring-zellige";
const rowTitle = "block text-lg font-semibold leading-snug text-zinc-900 group-hover:text-zellige";
const rowText = "mt-1 block text-pretty text-base leading-normal text-zinc-600";

/** Shorter guides are read in one go, so a table of contents only adds to them. */
const CONTENTS_FROM = 4;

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
  const tExplorer = await getTranslations("hubs.explorer");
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
  /* On screen one step up is enough: the overview, or else the topic. The title
     is the next thing on the page, so the trail does not repeat it. */
  const trail = [breadcrumbs[0], breadcrumbs[breadcrumbs.length - 2]];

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

  /* Only a named person is news; the team is the default. */
  const author = guide.author === "Atlas Munich Team" ? null : guide.author;
  const resources = localizedGuide.resources ?? [];
  const faqs = localizedGuide.faqs ?? [];

  const showContents = localizedGuide.sections.length >= CONTENTS_FROM;
  const contents = localizedGuide.sections.map(({ id, title }) => ({ id, title }));

  return (
    <div className="min-h-screen bg-ground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress guideSlug={guide.slug} />
      {tasks.length > 0 && <MovedSections moved={getMovedSections(guide.slug)} />}

      {/* Two columns from the title down: the guide on the left, what the
          reader has to bring and remember on the right. On a phone the card
          comes between the title and the first step. */}
      <div className="page-shell grid grid-cols-1 pb-12 pt-5 sm:pb-16 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-x-14 xl:grid-cols-[minmax(0,1fr)_23rem] xl:gap-x-20">
        <div className="min-w-0">
          <Breadcrumbs items={trail} className="mb-4 sm:mb-6" />
          <h1 className="display-title [overflow-wrap:anywhere] [--title-size:clamp(2rem,3.6vw,3rem)]">
            {localizedGuide.title}
          </h1>
          <p className="mt-4 max-w-[38rem] text-pretty text-lg leading-normal text-zinc-700">
            {localizedGuide.summary}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.9375rem] text-zinc-600">
            <span>
              {tasks.length > 0
                ? tExplorer("guides", { count: tasks.length })
                : `${localizedGuide.readingTime} ${t("minRead")}`}
              {author && ` ${t("by")} ${author}`}
            </span>
            {/* When the facts were last checked, and against what. */}
            <GuideFreshness
              verifiedAt={guide.lastVerified}
              source={guide.primarySource}
              initial={freshnessAt(guide.lastVerified)}
            />
          </div>
        </div>

        <Image
          src={GUIDE_ART[guide.categoryKey]}
          alt=""
          width={256}
          height={256}
          sizes="192px"
          className="hidden size-48 self-end justify-self-center object-contain lg:block print:hidden"
        />

        <aside className="mt-8 min-w-0 empty:hidden lg:col-start-2 lg:row-start-2 lg:mt-6">
          {localizedGuide.dossier && (
            <GuideDossier
              slug={guide.slug}
              guideTitle={localizedGuide.title}
              dossier={localizedGuide.dossier}
              verifiedAt={guide.lastVerified}
              source={guide.primarySource}
            />
          )}
          {/* Follows the reader once the card has scrolled away. */}
          {showContents && (
            <TableOfContents
              className="sticky top-28 mt-10 hidden lg:block print:hidden"
              sections={contents}
              ordered={guide.ordered}
            />
          )}
        </aside>

        <article className="mt-10 min-w-0 max-w-[45rem] lg:col-start-1 lg:row-start-2 lg:mt-12">
          {showContents && (
            <details className="group mb-10 rounded-2xl border border-border bg-card lg:hidden print:hidden">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between rounded-2xl px-5 font-semibold text-zinc-900 outline-none focus-visible:ring-2 focus-visible:ring-zellige [&::-webkit-details-marker]:hidden">
                {t("onThisPage")}
                <CaretDownIcon
                  className="size-5 text-zellige transition-transform duration-150 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <TableOfContents
                className="px-5 pb-4 [&_a]:min-h-11 [&_a]:items-center"
                sections={contents}
                ordered={guide.ordered}
                headed={false}
              />
            </details>
          )}

          {/* Dated changes, before the prose that states today's figures */}
          {localizedGuide.updates && localizedGuide.updates.length > 0 && (
            <GuideUpdates className="mb-10 sm:mb-12" updates={localizedGuide.updates} />
          )}

          {tasks.length > 0 && <GuideTasks tasks={tasks} />}

          {localizedGuide.sections.length > 0 && (
            <div>
              {localizedGuide.sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={cn(
                    block,
                    "relative scroll-mt-20 first:scroll-mt-28",
                    localizedGuide.ordered && "sm:pl-12"
                  )}
                >
                  {/* The number is only shown when the order matters, so it
                      always means "do this next". */}
                  <h2 className={blockTitle}>
                    {localizedGuide.ordered && (
                      <span className="mr-3 tabular-nums text-zellige sm:absolute sm:left-0 sm:mr-0">
                        {index + 1}
                      </span>
                    )}
                    {section.title}
                  </h2>
                  {/* The answer first: enough on its own for a reader who
                      is standing in a queue. */}
                  <p className="mb-5 mt-3 max-w-[40rem] text-pretty text-lg font-semibold leading-relaxed text-zinc-900">
                    {section.answer}
                  </p>

                  <GuideMarkdown>{section.content}</GuideMarkdown>

                  {section.warning && (
                    <div className="mt-6 flex max-w-[40rem] items-start gap-3 rounded-2xl bg-tint-saffron px-5 py-4">
                      <WarningIcon
                        className="mt-1 h-5 w-5 shrink-0 text-acc-saffron"
                        aria-hidden="true"
                      />
                      <p className="min-w-0 [overflow-wrap:anywhere] text-base leading-relaxed text-pretty text-zinc-900 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4">
                        <strong className="font-semibold">{t("warning")}: </strong>
                        <GuideInlineMarkdown>{section.warning}</GuideInlineMarkdown>
                      </p>
                    </div>
                  )}

                  {section.subsections?.map((sub) => (
                    <div key={sub.id} id={sub.id} className="mt-8 scroll-mt-28">
                      <h3 className="mb-2 text-balance font-display text-xl font-semibold tracking-[-0.02em] text-zinc-900">
                        {sub.title}
                      </h3>
                      <GuideMarkdown>{sub.content}</GuideMarkdown>
                    </div>
                  ))}
                </section>
              ))}
            </div>
          )}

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
