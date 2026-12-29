import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { Guide } from "@/types";

export function GuideCard({
  guide,
  className,
  children,
  pointed,
  href,
}: {
  guide: Pick<Guide, "slug" | "title" | "categoryKey" | "readingTime"> & { summary?: string };
  className?: string;
  children?: React.ReactNode;
  pointed?: boolean;
  href?: string;
}) {
  const t = useTranslations("hubs.explorer");
  const category = useTranslations("categories");
  return (
    <Link
      href={href ?? `/guides/${guide.slug}`}
      data-guide={guide.slug}
      className={cn(
        "atlas-panel group flex h-full w-full flex-col gap-2 p-4 transition-colors hover:border-zellige sm:gap-3 sm:p-5",
        pointed && "ring-2 ring-zellige",
        className
      )}
    >
      <span className="flex items-center justify-between gap-2 text-sm font-semibold text-zellige">
        {category(`${guide.categoryKey}.title`)} <ArrowRightIcon size={18} aria-hidden="true" />
      </span>
      <span className="text-pretty text-lg font-semibold leading-tight tracking-tight group-hover:text-zellige sm:text-xl">
        {guide.title}
      </span>
      {guide.summary && (
        <span className="line-clamp-3 text-[0.9375rem] leading-normal text-zinc-600 max-sm:hidden">
          {guide.summary}
        </span>
      )}
      <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-600 sm:pt-2">
        <span>{t("minutes", { count: guide.readingTime })}</span>
        {children}
      </span>
    </Link>
  );
}
