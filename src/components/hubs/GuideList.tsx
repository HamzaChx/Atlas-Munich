"use client";

// ============================================
// Atlas Munich – every guide as a card (the "List" view)
//
// No tree and nothing to open: all guides are on the page at once, in topic
// order, each saying what it covers, how long it takes and when it was last
// checked. The whole card is the link. The pills narrow it to one topic for
// anyone who wants less on screen, and share the URL hash with the tree.
// ============================================

import { useActiveFilterRow } from "@/hooks/useActiveFilterRow";
import { useTranslations } from "next-intl";
import { FilterPill } from "@/components/shared/FilterPill";
import { GuideCard } from "@/components/shared/GuideCard";
import { FreshnessBadge } from "@/components/shared/GuideFreshness";
import type { ExplorerTopic } from "@/lib/guide-tree-server";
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
  const filters = useActiveFilterRow(only);
  const total = topics.reduce((sum, topic) => sum + topic.guides.length, 0);

  return (
    <nav aria-label={t("label")}>
      {/* One scrolling line on phones, wrapping from sm up. */}
      <div
        ref={filters}
        role="group"
        aria-label={t("filterLabel")}
        className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        <FilterPill
          label={t("allTopics")}
          count={total}
          active={!only}
          onClick={() => onTopic(null)}
        />
        {topics.map((topic) => (
          <FilterPill
            key={topic.key}
            label={topic.title}
            count={topic.guides.length}
            active={only === topic.key}
            onClick={() => onTopic(only === topic.key ? null : topic.key)}
          />
        ))}
      </div>

      <ul className="mt-4 grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.flatMap((topic) =>
          topic.guides.map((guide) => (
            <li key={guide.slug} className="flex">
              <GuideCard
                guide={{ ...guide, categoryKey: topic.key }}
                href={guide.href}
                pointed={target.guide === guide.slug}
              >
                <FreshnessBadge
                  verifiedAt={guide.lastVerified}
                  initial={guide.freshness}
                  className="max-sm:hidden"
                />
              </GuideCard>
            </li>
          ))
        )}
      </ul>
    </nav>
  );
}
