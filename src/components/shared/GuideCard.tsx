import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { GUIDE_ART } from "@/lib/category-accents";
import { firstSentence } from "@/lib/text";
import { cn } from "@/lib/utils";
import type { Guide, GuideDossier } from "@/types";
import { ChecklistProgress } from "./ChecklistProgress";

/**
 * One guide: its topic, its name, one sentence, and the fact that matters most
 * (usually the deadline), so a reader can act on the list without opening it.
 */
export function GuideCard({
  guide,
  fact,
  needed,
  pointed,
  children,
}: {
  guide: Pick<Guide, "slug" | "title" | "summary" | "categoryKey" | "readingTime">;
  fact?: GuideDossier["facts"][number];
  /** The papers its checklist asks for, to show how far the reader got. */
  needed: string[];
  pointed?: boolean;
  children?: React.ReactNode;
}) {
  const t = useTranslations("hubs.explorer");
  const category = useTranslations("categories");
  const kinds = useTranslations("guidePage.dossier.kinds");
  return (
    <Link
      href={`/guides/${guide.slug}`}
      data-guide={guide.slug}
      className={cn(
        "atlas-panel group flex h-full w-full flex-col gap-2 p-4 transition-colors hover:border-zellige sm:gap-3 sm:p-5",
        pointed && "ring-2 ring-zellige"
      )}
    >
      <span className="flex items-start justify-between gap-4">
        <span>
          <span className="block text-sm font-semibold text-zinc-600">
            {category(`${guide.categoryKey}.title`)}
          </span>
          <span className="mt-1 block text-pretty text-lg font-semibold leading-tight tracking-tight group-hover:text-zellige sm:mt-2 sm:text-xl">
            {guide.title}
          </span>
        </span>
        <Image
          src={GUIDE_ART[guide.categoryKey]}
          alt=""
          width={256}
          height={256}
          sizes="64px"
          className="size-12 shrink-0 object-contain motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 sm:size-16"
        />
      </span>
      <span className="text-pretty text-[0.9375rem] leading-normal text-zinc-600 max-sm:hidden">
        {firstSentence(guide.summary)}
      </span>
      {fact && (
        <span className="text-pretty text-[0.9375rem] leading-normal text-zinc-800">
          <span className="font-semibold text-zinc-900">{kinds(fact.kind)}: </span>
          {fact.value}
        </span>
      )}
      <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-600 sm:pt-2">
        <span>{t("minutes", { count: guide.readingTime })}</span>
        <ChecklistProgress slug={guide.slug} needed={needed} />
        {children}
      </span>
    </Link>
  );
}
