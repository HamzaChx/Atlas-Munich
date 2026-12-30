// ============================================
// Atlas Munich – "What is changing"
//
// Prices and rules here change on fixed dates, mostly 1 January. This list
// puts the new figure in front of the reader with the day it starts, and keeps
// what is only announced visibly apart from what is already decided: people
// plan money and permits around these lines.
// ============================================

import { useLocale, useTranslations } from "next-intl";

import { fmtLongDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import type { GuideUpdate } from "@/types";

export function GuideUpdates({
  updates,
  className,
}: {
  updates: GuideUpdate[];
  className?: string;
}) {
  const t = useTranslations("guidePage");
  const locale = useLocale();
  const headingId = `guide-updates-${updates[0].id}`;

  return (
    <section aria-labelledby={headingId} className={cn("max-w-[40rem]", className)}>
      <h2
        id={headingId}
        className="font-display text-xl font-semibold tracking-[-0.02em] text-zinc-900"
      >
        {t("updates.title")}
      </h2>
      <dl className="mt-2 divide-y divide-border">
        {updates.map((update) => (
          <div key={update.id} className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[9.5rem_1fr]">
            <dt
              className={cn(
                "text-sm font-semibold sm:pt-0.5",
                update.from ? "text-acc-green" : "text-acc-saffron"
              )}
            >
              {update.from ? (
                <time dateTime={update.from}>{fmtLongDate(update.from, locale)}</time>
              ) : (
                t("updates.planned")
              )}
            </dt>
            <dd className="text-base leading-relaxed text-zinc-700 text-pretty">{update.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
