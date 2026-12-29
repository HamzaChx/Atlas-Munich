/**
 * The first thing under the film: what to do, in what order.
 *
 * Read straight from the "first 30 days" guide (titles and answers, in all
 * three languages), so nothing here can drift from the facts that guide is
 * checked against. The numbers are earned: each paper unlocks the next.
 */
import { getLocale, getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { getGuideBySlug } from "@/data/guides";
import { localizeGuide } from "@/data/guides-i18n";

const SLUG = "first-30-days-munich";

export async function FirstWeeks() {
  const source = getGuideBySlug(SLUG);
  if (!source) return null;
  const guide = await localizeGuide(source, await getLocale());
  const t = await getTranslations("home");

  return (
    <section
      aria-labelledby="first-weeks"
      className="page-shell grid gap-x-16 gap-y-8 pt-16 sm:pt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="self-start lg:sticky lg:top-28">
        <h2 id="first-weeks" className="display-section text-zinc-900 dark:text-zinc-50">
          {guide.title}
        </h2>
        <Link
          href={`/guides/${SLUG}`}
          className="mt-6 inline-flex min-h-12 items-center rounded-full bg-acc-blue px-6 font-semibold text-card outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-acc-blue focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
        >
          {t("firstWeeksCta")}
        </Link>
      </div>

      <ol className="divide-y divide-border">
        {guide.sections.map((section, i) => (
          <li key={section.id}>
            <Link
              href={`/guides/${SLUG}#${section.id}`}
              className="group grid grid-cols-[2rem_minmax(0,1fr)] rounded-xl py-5 outline-none focus-visible:ring-2 focus-visible:ring-zellige sm:grid-cols-[3rem_minmax(0,1fr)]"
            >
              <span className="display-wide font-display text-xl font-extrabold leading-tight tabular-nums text-acc-blue sm:text-2xl">
                {i + 1}
              </span>
              <span>
                <span className="display-wide block font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-zinc-900 decoration-2 underline-offset-4 group-hover:underline sm:text-2xl dark:text-zinc-50">
                  {section.title}
                </span>
                <span className="mt-1 block max-w-[38rem] text-pretty leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {section.answer}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
