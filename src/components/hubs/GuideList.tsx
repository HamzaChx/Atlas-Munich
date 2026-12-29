"use client";

// ============================================
// Atlas Munich – every guide as a card (the "List" view)
//
// No tree and nothing to open: all guides are on the page at once, in topic
// order, each saying what it covers, how long it takes and when it was last
// checked. The whole card is the link. The pills narrow it to one topic for
// anyone who wants less on screen, and share the URL hash with the tree.
// ============================================

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { CATEGORY_ACCENTS } from "@/lib/category-accents";
import { FreshnessBadge } from "@/components/shared/GuideFreshness";
import type { ExplorerGuide, ExplorerTopic } from "@/lib/guide-tree-server";
import type { CategoryKey } from "@/types";
import type { GuideTarget } from "./LifestyleGuides";

export function GuideList({
  topics,
  target,
  onTopic,
}: {
  topics: ExplorerTopic[];
  /** The topic or guide the URL hash points at. */
  target: GuideTarget;
  onTopic: (topic: CategoryKey | null) => void;
}) {
  const t = useTranslations("hubs.explorer");
  /* A link to one guide shows them all, with that one marked. */
  const only = target.guide ? null : target.topic;
  const shown = only ? topics.filter((topic) => topic.key === only) : topics;
  const total = topics.reduce((sum, topic) => sum + topic.guides.length, 0);

  return (
    <nav aria-label={t("label")}>
      {/* One scrolling line on phones, wrapping from sm up. */}
      <div
        role="group"
        aria-label={t("filterLabel")}
        className="-mx-4 flex gap-1.5 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        <Pill
          label={t("allTopics")}
          count={total}
          active={!only}
          tint="bg-tint-green"
          acc="text-acc-green"
          onClick={() => onTopic(null)}
        />
        {topics.map((topic) => (
          <Pill
            key={topic.key}
            label={topic.title}
            count={topic.guides.length}
            active={only === topic.key}
            {...CATEGORY_ACCENTS[topic.key]}
            onClick={() => onTopic(only === topic.key ? null : topic.key)}
          />
        ))}
      </div>

      <ul className="mt-4 grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.flatMap((topic) =>
          topic.guides.map((guide) => (
            <li key={guide.slug} className="flex">
              <GuideTile topic={topic} guide={guide} pointed={target.guide === guide.slug} />
            </li>
          ))
        )}
      </ul>
    </nav>
  );
}

function Pill({
  label,
  count,
  active,
  tint,
  acc,
  dot,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  tint: string;
  acc: string;
  dot?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-zellige/50 sm:min-h-10",
        active
          ? cn(tint, acc)
          : "bg-muted text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
      )}
    >
      {dot && <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", dot)} />}
      {label}
      <span className={cn("tabular-nums", !active && "text-zinc-600 dark:text-zinc-400")}>
        {count}
      </span>
    </button>
  );
}

/** A card in its topic's colour. The summary shows from sm up; on phones it is
    left out so all of them are a couple of thumb swipes, not a long page. */
function GuideTile({
  topic,
  guide,
  pointed,
}: {
  topic: ExplorerTopic;
  guide: ExplorerGuide;
  pointed: boolean;
}) {
  const t = useTranslations("hubs.explorer");
  const accent = CATEGORY_ACCENTS[topic.key];
  return (
    <Link
      href={guide.href}
      data-guide={guide.slug}
      style={{ "--hue": accent.line } as React.CSSProperties}
      className={cn(
        "group flex w-full flex-col rounded-3xl p-5 outline-none focus-visible:ring-2 focus-visible:ring-(--hue) sm:p-6",
        accent.tint,
        pointed && "ring-2 ring-(--hue)"
      )}
    >
      <span className={cn("text-sm font-semibold", accent.acc)}>{topic.title}</span>
      <span className="display-wide mt-1 text-pretty font-display text-lg font-extrabold leading-tight tracking-[-0.025em] text-zinc-900 decoration-2 underline-offset-4 group-hover:underline sm:text-xl dark:text-zinc-50">
        {guide.title}
      </span>
      <span className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-zinc-700 max-sm:hidden dark:text-zinc-200">
        {guide.summary}
      </span>
      <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-sm text-zinc-700 sm:pt-5 dark:text-zinc-300">
        <span>{t("minutes", { count: guide.readingTime })}</span>
        <FreshnessBadge
          verifiedAt={guide.lastVerified}
          initial={guide.freshness}
          className="max-sm:hidden"
        />
      </span>
    </Link>
  );
}
