import { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import {
  Breadcrumbs,
  TableOfContents,
  GuideFaqEntry,
  GuideCard,
  ShareButton,
  ReadingProgress,
} from "@/components/shared";
import { GuideFreshness } from "@/components/shared/GuideFreshness";
import { GuideDossier } from "@/components/shared/GuideDossier";
import { GuideInlineMarkdown, GuideMarkdown } from "@/components/shared/GuideMarkdown";
import { GuideUpdates } from "@/components/shared/GuideUpdates";
import { GuideTasks } from "@/components/shared/GuideTasks";
import { MovedSections } from "@/components/shared/MovedSections";
import { GuideStepPrompt } from "@/components/shared/GuideStepPrompt";
import Image from "next/image";
import { GUIDE_ART } from "@/lib/category-accents";
import { neededPapers } from "@/lib/guide-text";
import { personaForCategory } from "@/lib/guide-personas";
import { freshnessAt } from "@/lib/date";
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
import { ArrowUpRightIcon, WarningIcon } from "@phosphor-icons/react/dist/ssr";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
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

const sideHeading = "mb-4 font-display text-lg font-semibold tracking-[-0.02em] text-zinc-900";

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
  const tStep = await getTranslations("guidePage.stepPrompt");

  const category = getCategoryByKey(guide.categoryKey);
  // The assistant who owns this topic answers the prompts.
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

  /* Only a named person is news; the team is the default. */
  const author = guide.author === "Atlas Munich Team" ? null : guide.author;
  const resources = localizedGuide.resources ?? [];
  const faqs = localizedGuide.faqs ?? [];

  const resourceList = (
    <ul className="space-y-4">
      {resources.map((resource) => (
        <li key={resource.id}>
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-md outline-none focus-visible:ring-2 focus-visible:ring-zellige focus-visible:ring-offset-4 focus-visible:ring-offset-ground"
          >
            <span className="flex items-start justify-between gap-3 text-[0.9375rem] font-semibold leading-snug text-zinc-900 decoration-current/40 underline-offset-4 group-hover:underline">
              {resource.title}
              <ArrowUpRightIcon
                className="mt-0.5 h-4 w-4 shrink-0 text-zellige"
                aria-hidden="true"
              />
            </span>
            {resource.description && (
              <span className="mt-1 block text-sm leading-relaxed text-zinc-600">
                {resource.description}
              </span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="min-h-screen bg-ground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress guideSlug={guide.slug} />
      {tasks.length > 0 && <MovedSections moved={getMovedSections(guide.slug)} />}

      <section className="page-shell pt-5 sm:pt-8">
        <div className="mb-6 flex items-center justify-between gap-8 sm:mb-10">
          <div className="min-w-0">
            {/* The title is the next thing on the page, so the trail stops
                one short of repeating it. */}
            <Breadcrumbs items={breadcrumbs.slice(0, -1)} className="mb-4 sm:mb-6" />
            <h1 className="display-title max-w-[26ch] [overflow-wrap:anywhere]">
              {localizedGuide.title}
            </h1>
            <p className="mt-4 max-w-[40rem] text-pretty text-base leading-normal text-zinc-600 sm:text-lg">
              {localizedGuide.summary}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[0.9375rem] text-zinc-700">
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
            sizes="208px"
            className="hidden size-44 object-contain md:block lg:mr-16 lg:size-52 print:hidden"
          />
        </div>
        {localizedGuide.dossier && (
          <GuideDossier
            slug={guide.slug}
            guideTitle={localizedGuide.title}
            dossier={localizedGuide.dossier}
            verifiedAt={guide.lastVerified}
            source={guide.primarySource}
          />
        )}
      </section>

      {/* ========== CONTENT ========== */}
      <section className="page-shell py-8 sm:py-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-20">
          <article className="min-w-0">
            {/* Dated changes, before the prose that states today's figures */}
            {localizedGuide.updates && localizedGuide.updates.length > 0 && (
              <GuideUpdates className="mb-8 lg:mb-12" updates={localizedGuide.updates} />
            )}

            {localizedGuide.sections.length > 0 && (
              <TableOfContents className="mb-8 lg:hidden" sections={localizedGuide.sections} />
            )}

            {tasks.length > 0 && <GuideTasks tasks={tasks} />}

            <div className="space-y-10 sm:space-y-14">
              {localizedGuide.sections.map((section, index) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  {/* The number is only shown when the order matters, so it
                      always means "do this next". */}
                  <h2 className="display-section max-w-[32ch]">
                    {localizedGuide.ordered && (
                      <span className="mr-3 tabular-nums text-zellige">{index + 1}</span>
                    )}
                    {section.title}
                  </h2>
                  {/* The answer first: enough on its own for a reader who
                        is standing in a queue. */}
                  <p className="mb-6 mt-4 max-w-[56ch] text-lg font-medium leading-relaxed text-pretty text-zinc-900 sm:text-xl sm:leading-relaxed">
                    {section.answer}
                  </p>

                  <GuideMarkdown>{section.content}</GuideMarkdown>

                  {section.warning && (
                    <div className="mt-6 flex max-w-[42.5rem] items-start gap-3.5 rounded-2xl bg-tint-saffron px-5 py-4">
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

                  {/* Subsections */}
                  {section.subsections?.map((sub) => (
                    <div key={sub.id} id={sub.id} className="mt-9 scroll-mt-28">
                      <h3 className="mb-3 max-w-[68ch] display-wide font-display text-xl font-semibold tracking-[-0.025em] text-balance text-zinc-900 sm:text-2xl">
                        {sub.title}
                      </h3>
                      <GuideMarkdown>{sub.content}</GuideMarkdown>
                    </div>
                  ))}

                  {persona && (
                    <GuideStepPrompt
                      className="mt-7"
                      persona={persona}
                      question={tStep("question", {
                        guide: localizedGuide.title,
                        step: section.title,
                      })}
                      stuckLabel={tStep("stuck")}
                      askLabel={tStep("ask", { name: persona.name })}
                    />
                  )}
                </section>
              ))}
            </div>

            {resources.length > 0 && (
              <section className="mt-16 lg:hidden">
                <h2 className={sideHeading}>{t("helpfulResources")}</h2>
                {resourceList}
              </section>
            )}

            <p className="mt-16 text-[0.9375rem] text-zinc-600">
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
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 -ml-4 max-h-[calc(100dvh-7rem)] space-y-10 overflow-y-auto overscroll-contain pb-4 pl-4">
              {localizedGuide.sections.length > 0 && (
                <TableOfContents className="-ml-4" sections={localizedGuide.sections} />
              )}
              {resources.length > 0 && (
                <div>
                  <h2 className={sideHeading}>{t("resources")}</h2>
                  {resourceList}
                </div>
              )}
              <ShareButton
                text={t("shareThisGuide")}
                className="min-h-11 w-full rounded-full border-transparent bg-muted text-[0.9375rem] font-semibold text-zinc-900 shadow-none"
              />
            </div>
          </aside>
        </div>

        {faqs.length > 0 && (
          <div className="mt-12 grid gap-x-16 gap-y-8 sm:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <h2 className="display-section text-zinc-900">{t("frequentlyAsked")}</h2>
            <GuideFaqEntry faqs={faqs} />
          </div>
        )}

        {/* ========== WHERE NEXT ========== */}
        <div className="no-print mt-12 sm:mt-16">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h2 className="display-section text-zinc-900">{t("continueLearning")}</h2>
            <Link href="/guides" className={buttonVariants({ variant: "outline" })}>
              {t("bottomCTAAllGuides")}
            </Link>
          </div>
          {relatedGuides.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {relatedGuides.slice(0, 4).map((related) => (
                <GuideCard
                  key={related.slug}
                  guide={related}
                  fact={related.dossier?.facts[0]}
                  needed={neededPapers(related)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
