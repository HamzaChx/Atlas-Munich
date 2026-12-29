"use client";

// ============================================
// Atlas Munich – FAQ topic grid
//
// FAQAccordion used to flatten every question for a hub into one accordion,
// which is fine at six questions and unusable at sixteen — the studies hub's
// thirteen kvr-residence questions and three university-life ones landed in
// the same unbroken column. This groups them by the categoryKey the data
// already carries (see src/lib/faq-topics.ts) into topic cards, and moves
// the actual questions into a sheet with its own search box, so a reader
// with one specific question never has to scroll past a dozen others to
// find it.
// ============================================

import * as React from "react";
import { useTranslations } from "next-intl";

import { BottomSheet, BottomSheetContent } from "@/components/ui/bottom-sheet";
import { cn } from "@/lib/utils";
import { TOPIC_ACCENTS } from "@/lib/faq-accents";
import { groupFaqsByTopic, type FaqTopicKey } from "@/lib/faq-topics";
import { FaqTopicSheet } from "./FaqTopicSheet";
import type { FAQ } from "@/types";

interface FaqTopicGridProps {
  faqs: FAQ[];
  className?: string;
}

export function FaqTopicGrid({ faqs, className }: FaqTopicGridProps) {
  const t = useTranslations("categories");
  const tHubs = useTranslations("hubs");
  const groups = React.useMemo(() => groupFaqsByTopic(faqs), [faqs]);

  const [sheetOpen, setSheetOpen] = React.useState(false);
  /* Separate from `sheetOpen` on purpose: this stays pointed at the last
     opened topic through the close animation instead of clearing to null,
     so BottomSheetContent's subtree stays mounted across opens/closes (only
     `open` toggles) rather than being torn down mid-animation — the same
     shape PlacesBrowser's `selected`/`sheetOpen` pair already uses. */
  const [displayedKey, setDisplayedKey] = React.useState<FaqTopicKey | null>(null);
  const [deepLinkFaqId, setDeepLinkFaqId] = React.useState<string | undefined>(undefined);

  /* Deep links from the old /faq page arrive as `#faq-kvr-3`. The fragment
     never reaches the server, so nothing upstream can route it: opening the
     right topic's sheet has to happen here, once mounted. */
  React.useEffect(() => {
    const target = window.location.hash.slice(1);
    const faq = faqs.find((f) => f.id === target);
    if (!faq) return;
    setDisplayedKey(faq.categoryKey ?? "general");
    setDeepLinkFaqId(target);
    setSheetOpen(true);
  }, [faqs]);

  if (!faqs.length) return null;

  const activeGroup = groups.find((g) => g.topic.key === displayedKey);
  const topicLabel = (key: FaqTopicKey) =>
    key === "general" ? tHubs("faqGeneralTopic") : t(`${key}.title`);

  return (
    <div className={className}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {groups.map(({ topic, faqs: topicFaqs }) => {
          const accent = TOPIC_ACCENTS[topic.key];
          return (
            <button
              key={topic.key}
              type="button"
              onClick={() => {
                setDeepLinkFaqId(undefined);
                setDisplayedKey(topic.key);
                setSheetOpen(true);
              }}
              className={cn(
                "flex min-h-28 flex-col justify-between transition-opacity hover:opacity-85 rounded-3xl p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-zellige sm:min-h-32 sm:p-5",
                accent.tint,
                /* The catch-all closes the grid: it takes whatever is left
                   of the last row at each width. */
                topic.key === "general" && "col-span-2 sm:col-span-3 lg:col-span-2"
              )}
            >
              <span className="display-wide block text-balance font-display text-lg font-extrabold leading-tight tracking-[-0.025em] text-zinc-900 sm:text-xl dark:text-zinc-50">
                {topicLabel(topic.key)}
              </span>
              <span className={cn("mt-4 block text-sm font-semibold", accent.acc)}>
                {tHubs("faqTopicCount", { count: topicFaqs.length })}
              </span>
            </button>
          );
        })}
      </div>

      {/* Every question and answer stays in the prerendered HTML, hidden
          (not just visually) regardless of whether any sheet is ever
          opened — the same convention the guide tree/graph uses for
          collapsed panels, so search engines index every answer
          independent of this interactive card+sheet layer. */}
      <div hidden>
        {groups.map(({ topic, faqs: topicFaqs }) => (
          <div key={topic.key}>
            <h3>{topicLabel(topic.key)}</h3>
            {topicFaqs.map((faq) => (
              <div key={faq.id}>
                <p>{faq.question}</p>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        ))}
      </div>

      <BottomSheet
        open={sheetOpen}
        onOpenChange={(open) => {
          setSheetOpen(open);
          if (!open) setDeepLinkFaqId(undefined);
        }}
      >
        {activeGroup && (
          <BottomSheetContent
            title={topicLabel(activeGroup.topic.key)}
            className="sm:mx-auto sm:max-w-lg"
          >
            <FaqTopicSheet faqs={activeGroup.faqs} deepLinkFaqId={deepLinkFaqId} />
          </BottomSheetContent>
        )}
      </BottomSheet>
    </div>
  );
}
