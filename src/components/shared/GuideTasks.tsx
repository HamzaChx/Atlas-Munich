import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { neededPapers } from "@/lib/guide-text";
import type { Guide } from "@/types";
import { ChecklistProgress } from "./ChecklistProgress";

/** The body of an overview: its task guides, in the order a reader needs them. */
export function GuideTasks({ tasks, className }: { tasks: Guide[]; className?: string }) {
  const t = useTranslations("hubs.explorer");
  const kinds = useTranslations("guidePage.dossier.kinds");
  return (
    <ol className={className}>
      {tasks.map((task) => {
        const fact = task.dossier?.facts[0];
        return (
          <li key={task.slug} className="border-t border-border last:border-b">
            <Link
              href={`/guides/${task.slug}`}
              className="group flex items-start justify-between gap-6 py-6 outline-none focus-visible:ring-2 focus-visible:ring-zellige sm:py-8"
            >
              <span className="min-w-0">
                <span className="display-section block max-w-[32ch] group-hover:text-zellige">
                  {task.title}
                </span>
                <span className="mt-3 block max-w-[60ch] text-pretty text-base leading-relaxed text-zinc-700 sm:text-lg sm:leading-relaxed">
                  {task.summary}
                </span>
                {fact && (
                  <span className="mt-2 block max-w-[60ch] text-pretty text-base leading-relaxed text-zinc-800">
                    <span className="font-semibold text-zinc-900">{kinds(fact.kind)}: </span>
                    {fact.value}
                  </span>
                )}
                <span className="mt-3 flex flex-wrap items-center gap-x-4 text-[0.9375rem] text-zinc-600">
                  {t("minutes", { count: task.readingTime })}
                  <ChecklistProgress slug={task.slug} needed={neededPapers(task)} />
                </span>
              </span>
              <ArrowRightIcon className="mt-2 size-6 shrink-0 text-zellige" aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
