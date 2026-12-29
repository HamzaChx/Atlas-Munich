import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

import { getHub } from "@/data/hubs";
import { getAssistantsForHub, isLive } from "@/data/assistants";
import { guides } from "@/data/guides";
import { localizeGuides } from "@/data/guides-i18n";
import { getGuideExplorer } from "@/lib/guide-tree-server";
import { PageHead } from "@/components/shared/PageHead";
import { getFaqsByHub } from "@/data/faqs";
import { localizeFaqs } from "@/data/faqs-i18n";
import { faqPageJsonLd } from "@/lib/structured-data";
import { LifestyleGuides } from "./LifestyleGuides";
import { QuestionExplorer } from "./QuestionExplorer";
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
  const tMap = await getTranslations("neighborhood");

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

      {hubKey === "lifestyle" ? (
        <header className="page-shell flex flex-wrap items-end justify-between gap-x-8 gap-y-3 pb-5 pt-6 sm:pt-9">
          <h1 className="font-display text-[clamp(2.4rem,5.9vw,5rem)] font-bold leading-[0.98] tracking-[-0.06em] text-foreground">
            {tMap("lead")} <span className="text-zellige">{tMap("accent")}</span>
          </h1>
          <p className="max-w-[19rem] text-pretty leading-snug text-zinc-600 sm:pb-1">
            {tMap("intro")}
          </p>
        </header>
      ) : (
        <PageHead title={t(`${hubKey}.title`)} subtitle={t(`${hubKey}.subtitle`)} />
      )}

      <div className="page-shell pb-20 sm:pb-28">
        {hubGuides.length > 0 && (
          <section aria-label={t("guidesTitle")}>
            <LifestyleGuides topics={explorerTopics} />
          </section>
        )}

        {helpers.length > 0 && (
          <section className="mt-12 sm:mt-16">
            <h2 className="display-section text-zinc-900">{t("helpersTitle")}</h2>
            <div className="mt-5 flex flex-col gap-2.5">
              {helpers.map((helper) => (
                <Link
                  key={helper.key}
                  href={helper.chatPath!}
                  className="group flex items-center gap-4 atlas-panel px-4 py-3.5 transition-colors hover:border-zellige"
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
                    <span className="block truncate text-sm font-semibold text-zinc-900">
                      {tTools(`tools.${helper.key}.title`)}
                    </span>
                    <span className="block truncate text-xs text-zinc-500">
                      {tTools(`tools.${helper.key}.description`)}
                    </span>
                  </span>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 text-zellige transition-colors duration-200 group-hover:translate-x-0.5 group-hover:text-zinc-500" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {hubFaqs.length > 0 && (
          <section id="questions" className="mt-12 scroll-mt-24 sm:mt-16">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="display-section text-zinc-900">{t("questionsTitle")}</h2>
              <Link
                href="/faq"
                className="flex min-h-11 shrink-0 items-center gap-1.5 font-semibold text-zellige underline-offset-4 hover:underline"
              >
                {t("faqAll")} <ArrowRightIcon size={18} aria-hidden="true" />
              </Link>
            </div>
            <QuestionExplorer faqs={hubFaqs} />
          </section>
        )}
      </div>
    </div>
  );
}
