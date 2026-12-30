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
          <li key={task.slug} className="border-t border-border first:border-t-0 first:[&>a]:pt-0">
            <Link
              href={`/guides/${task.slug}`}
              className="group flex items-start justify-between gap-6 py-6 outline-none focus-visible:ring-2 focus-visible:ring-zellige"
            >
              <span className="min-w-0">
                <span className="display-section block group-hover:text-zellige">{task.title}</span>
                <span className="mt-2 block text-pretty text-[1.0625rem] leading-relaxed text-zinc-700">
                  {task.summary}
                </span>
                {fact && (
                  <span className="mt-1.5 block text-pretty text-base leading-relaxed text-zinc-800">
                    <span className="font-semibold text-zinc-900">{kinds(fact.kind)}: </span>
                    {fact.value}
                  </span>
                )}
                <span className="mt-3 flex flex-wrap items-center gap-x-4 text-[0.9375rem] text-zinc-600">
                  {t("minutes", { count: task.readingTime })}
                  <ChecklistProgress slug={task.slug} needed={neededPapers(task)} />
                </span>
              </span>
              <ArrowRightIcon className="mt-1.5 size-5 shrink-0 text-zellige" aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
