"use client";

// ============================================
// Atlas Munich – FAQ directory
//
// Every question on the site in one place. The first render shows all
// topics with every answer in the markup, and that render is what gets
// prerendered, so a crawler (or a reader without JavaScript) receives the
// full text. The filter pills and search only narrow what is already there.
//
// Questions are native <details>, so they open and close without script,
// and `/faq#faq-kvr-3` deep links open their question once mounted.
//
// ============================================

import * as React from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

import { FaqItem } from "@/components/shared/FaqItem";
import { FilterPill } from "@/components/shared/FilterPill";
import { useActiveFilterRow } from "@/hooks/useActiveFilterRow";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";
import type { FaqTopicKey } from "@/lib/faq-topics";

export interface FaqTopicView {
  key: FaqTopicKey;
  title: string;
  /** Hub that covers this topic in depth, with its label. */
  hubHref?: string;
  hubLabel: string;
  faqs: { id: string; question: string; answer: string }[];
}

type Filter = FaqTopicKey | "all";

export function FaqDirectory({ topics }: { topics: FaqTopicView[] }) {
  const t = useTranslations("faq");
  const [filter, setFilter] = React.useState<Filter>("all");
  const [query, setQuery] = React.useState("");

  /* Open the question a deep link points at. Runs on mount and on later
     in-page hash changes (the mobile search overlay links here). */
  React.useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id.startsWith("faq-")) return;
      const el = document.getElementById(id);
      if (!(el instanceof HTMLDetailsElement)) return;
      setFilter("all");
      setQuery("");
      el.open = true;
      requestAnimationFrame(() => el.scrollIntoView({ block: "center" }));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const filters = useActiveFilterRow(filter);
  const q = query.trim().toLowerCase();
  const matches = (faq: { question: string; answer: string }) =>
    !q || faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q);

  const visibleTopics = topics
    .filter((topic) => filter === "all" || topic.key === filter)
    .map((topic) => ({ ...topic, visible: topic.faqs.filter(matches) }))
    .filter((topic) => topic.visible.length > 0);

  const total = topics.reduce((sum, topic) => sum + topic.faqs.length, 0);
  const shown = visibleTopics.reduce((sum, topic) => sum + topic.visible.length, 0);

  return (
    <div>
      {/* Filters and search */}
      <div className="bg-ground pb-2">
        <div className="flex flex-col gap-3">
          <div className="relative sm:max-w-lg">
            <MagnifyingGlassIcon
              aria-hidden="true"
              className="absolute left-4 top-4 size-4 text-zinc-500"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchPlaceholder")}
              className="atlas-search pl-11"
            />
          </div>
          <div
            ref={filters}
            role="group"
            aria-label={t("topics")}
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            <FilterPill
              active={filter === "all"}
              onClick={() => setFilter("all")}
              label={t("filters.all")}
              count={total}
            />
            {topics.map((topic) => {
              return (
                <FilterPill
                  key={topic.key}
                  active={filter === topic.key}
                  onClick={() => setFilter(filter === topic.key ? "all" : topic.key)}
                  label={topic.title}
                  count={topic.faqs.length}
                />
              );
            })}
          </div>
        </div>
      </div>

      {q && (
        <p className="mt-2 text-sm text-zinc-500" aria-live="polite">
          {shown} {shown === 1 ? t("results.result") : t("results.results")} {t("results.for")}{" "}
          <span className="font-semibold text-zinc-800">“{query.trim()}”</span>
        </p>
      )}

      {visibleTopics.length === 0 ? (
        <div className="mt-10 atlas-panel px-6 py-12 text-center">
          <p className="font-display text-lg font-semibold text-zinc-900">{t("noResults")}</p>
          <p className="mt-1 text-sm text-zinc-500">{t("noResultsDescription")}</p>
        </div>
      ) : (
        <div className="mt-4 space-y-10 sm:space-y-16">
          {visibleTopics.map((topic) => {
            return (
              <section
                key={topic.key}
                aria-labelledby={`topic-${topic.key}`}
                className="grid gap-x-16 gap-y-2 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
              >
                <div className="self-start lg:sticky lg:top-24">
                  <h2 id={`topic-${topic.key}`} className="display-section">
                    {topic.title}
                  </h2>
                  {topic.hubHref && (
                    <Link
                      href={topic.hubHref}
                      className="inline-flex min-h-11 items-center font-semibold text-zellige underline-offset-4 hover:underline"
                    >
                      {topic.hubLabel}
                    </Link>
                  )}
                </div>

                <div className="space-y-2">
                  {topic.visible.map((faq) => (
                    <FaqItem key={faq.id} faq={faq} className="scroll-mt-24" />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
