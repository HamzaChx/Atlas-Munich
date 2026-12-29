import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { getAllFaqs } from "@/data/faqs";
import { localizeFaqs } from "@/data/faqs-i18n";
import { categoryHref, getHub } from "@/data/hubs";
import { groupFaqsByTopic } from "@/lib/faq-topics";
import { PageHead } from "@/components/shared/PageHead";
import { pageMetadata } from "@/lib/metadata";
import type { CategoryKey } from "@/types";
import { FaqDirectory, type FaqTopicView } from "./FaqDirectory";

interface PageProps {
  params: Promise<{ locale: string }>;
}

/**
 * Every question on the site, server-rendered and indexable.
 *
 * This route used to be a client-only forwarder marked `noindex`, which meant
 * a crawler requesting /faq received an empty shell. The questions still
 * appear on the hub each one belongs to; this page is the one place that
 * lists them all, and its anchors (`/faq#faq-kvr-3`) resolve on the page
 * itself rather than through a client redirect.
 *
 * No `FAQPage` markup here on purpose: the hubs already mark up the same
 * questions, and Google asks for a repeated FAQ to be marked up only once.
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faq" });

  return pageMetadata({
    locale,
    path: "/faq",
    title: `${t("title")} ${t("titleHighlight")}`,
    description: t("subtitle"),
  });
}

export default async function FaqPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("faq");
  const tCategories = await getTranslations("categories");
  const tHome = await getTranslations("home");

  const localizedFaqs = await localizeFaqs(getAllFaqs(), locale);
  const topics: FaqTopicView[] = groupFaqsByTopic(localizedFaqs).map(({ topic, faqs }) => {
    const isGeneral = topic.key === "general";
    /* A category's questions point at its branch of the guide tree; the
       uncategorised ones (first week, food) at the community. */
    const community = getHub("community");
    return {
      key: topic.key,
      title: isGeneral ? t("general") : tCategories(`${topic.key}.title`),
      hubHref: isGeneral ? community.route : categoryHref(topic.key as CategoryKey),
      hubLabel: isGeneral ? tHome("showcase.community.title") : t("openGuides"),
      faqs: faqs.map(({ id, question, answer }) => ({ id, question, answer })),
    };
  });

  return (
    <div className="min-h-screen bg-ground">
      <PageHead title={`${t("title")} ${t("titleHighlight")}`} />
      <div className="page-shell pb-24 sm:pb-32">
        <FaqDirectory topics={topics} />
      </div>
    </div>
  );
}
