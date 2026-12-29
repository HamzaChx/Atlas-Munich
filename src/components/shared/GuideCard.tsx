"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { CATEGORY_ACCENTS } from "@/lib/category-accents";
import { cn } from "@/lib/utils";
import type { Guide } from "@/types";

/** A guide on its topic's tint, the same plate it has in the guides list. */
export function GuideCard({ guide, className }: { guide: Guide; className?: string }) {
  const t = useTranslations("guidePage");
  const tCategories = useTranslations("categories");
  const accent = CATEGORY_ACCENTS[guide.categoryKey];

  return (
    <Link
      href={`/guides/${guide.slug}`}
      style={{ "--hue": accent.line } as React.CSSProperties}
      className={cn(
        "group flex h-full flex-col rounded-3xl p-5 outline-none focus-visible:ring-2 focus-visible:ring-(--hue) sm:p-6",
        accent.tint,
        className
      )}
    >
      <span className="display-wide text-pretty font-display text-lg font-extrabold leading-tight tracking-[-0.025em] text-zinc-900 decoration-2 underline-offset-4 group-hover:underline sm:text-xl dark:text-zinc-50">
        {guide.title}
      </span>
      <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-8 text-sm">
        <span className={cn("font-semibold", accent.acc)}>
          {tCategories(`${guide.categoryKey}.title`)}
        </span>
        <span className="text-zinc-700 dark:text-zinc-300">
          {guide.readingTime} {t("minRead")}
        </span>
      </span>
    </Link>
  );
}
