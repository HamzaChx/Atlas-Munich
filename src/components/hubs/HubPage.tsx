import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";

import { getHub } from "@/data/hubs";
import { getAssistantsForHub, isLive } from "@/data/assistants";
import { guides } from "@/data/guides";
import { localizeGuides } from "@/data/guides-i18n";
import { getGuideExplorer } from "@/lib/guide-tree-server";
import { FaqTopicGrid } from "@/components/shared";
import { PageHead } from "@/components/shared/PageHead";
import { getFaqsByHub } from "@/data/faqs";
import { localizeFaqs } from "@/data/faqs-i18n";
import { faqPageJsonLd } from "@/lib/structured-data";
import { LifestyleGuides } from "./LifestyleGuides";
import type { HubKey } from "@/types";

/**
 * The shared body of a journey hub.
 *
 * A hub answers one stage of the move. It gathers the guides, the helpers and
 * (from phase three) the questions that belong to that stage, so a reader
 * never has to work out whether their answer is filed under "Guides", "Tools"
 * or "FAQ".
 */
export async function HubPage({ hubKey, locale }: { hubKey: HubKey; locale: string }) {
  const hub = getHub(hubKey);
  const t = await getTranslations("hubs");
  const tTools = await getTranslations("tools");

  const hubGuides = await localizeGuides(
    guides.filter((guide) => hub.categoryKeys.includes(guide.categoryKey)),
    locale
  );
  const helpers = getAssistantsForHub(hubKey).filter(isLive);
  const explorerTopics = hubGuides.length > 0 ? await getGuideExplorer(locale, hubKey) : [];
  /* The questions that belong to this stage of the move. They used to live on
     a single /faq page where a reader had to know to look for them. */
  const hubFaqs = await localizeFaqs(getFaqsByHub(hubKey), locale);
  const faqSchema = faqPageJsonLd(hubFaqs);

  return (
    <div className="min-h-screen bg-ground">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <PageHead
        title={`${t(`${hubKey}.title`)} ${t(`${hubKey}.titleHighlight`)}`}
        subtitle={t(`${hubKey}.subtitle`)}
      />

      <div className="page-shell pb-20 sm:pb-28">
        {hubGuides.length > 0 && (
          /* Straight on the page, no tinted panel: each topic brings its own
             colour to its branch, and a coloured ground would fight them all. */
          <section aria-label={t("guidesTitle")}>
            <LifestyleGuides topics={explorerTopics} />
          </section>
        )}

        {helpers.length > 0 && (
          <section className="mt-20 sm:mt-28">
            <h2 className="display-section text-zinc-900 dark:text-zinc-50">{t("helpersTitle")}</h2>
            <div className="mt-5 flex flex-col gap-2.5">
              {helpers.map((helper) => (
                <Link
                  key={helper.key}
                  href={helper.chatPath!}
                  className="group flex items-center gap-4 rounded-2xl bg-muted px-4 py-3.5 transition-colors hover:bg-tint-blue"
                >
                  {helper.avatar && (
                    <span className="flex h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={helper.avatar}
                        alt=""
                        width={40}
                        height={40}
                        className="h-full w-full object-cover"
                      />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    {/* Task first, name second. */}
                    <span className="block truncate text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      {tTools(`tools.${helper.key}.title`)}
                    </span>
                    <span className="block truncate text-xs text-zinc-500 dark:text-zinc-400">
                      {tTools(`tools.${helper.key}.description`)}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-zinc-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-zinc-500 dark:text-zinc-600 dark:group-hover:text-zinc-300" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {hubFaqs.length > 0 && (
          <section id="questions" className="mt-20 scroll-mt-24 sm:mt-28">
            <h2 className="display-section text-zinc-900 dark:text-zinc-50">
              {t("questionsTitle")}
            </h2>
            <div className="mt-8">
              <FaqTopicGrid faqs={hubFaqs} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
