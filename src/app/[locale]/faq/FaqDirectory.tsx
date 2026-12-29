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
// No icons on this page (a standing design rule): the disclosure marker is a
// `+` that turns 45 degrees, and an open question takes its topic's colour.
// ============================================

import * as React from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

import { FaqItem } from "@/components/shared/FaqItem";
import { cn } from "@/lib/utils";
import { TOPIC_ACCENTS } from "@/lib/faq-accents";
import type { FaqTopicKey } from "@/lib/faq-topics";

export interface FaqTopicView {
  key: FaqTopicKey;
  title: string;
  /** Hub that covers this topic in depth, with its label. */
  hubHref: string;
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
      <div className="sticky top-(--header-h) z-20 -mx-4 bg-ground px-4 pb-4 pt-3 sm:mx-0 sm:px-0">
        <div className="flex flex-col gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className="h-12 w-full rounded-full bg-muted px-5 text-base text-zinc-900 outline-none placeholder:text-zinc-600 focus-visible:ring-2 focus-visible:ring-zellige/50 sm:max-w-md dark:text-zinc-50 dark:placeholder:text-zinc-400"
          />
          <div
            role="group"
            aria-label={t("topics")}
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            <FilterPill
              active={filter === "all"}
              onClick={() => setFilter("all")}
              label={t("filters.all")}
              count={total}
              tint="bg-tint-green"
              acc="text-acc-green"
            />
            {topics.map((topic) => {
              const accent = TOPIC_ACCENTS[topic.key];
              return (
                <FilterPill
                  key={topic.key}
                  active={filter === topic.key}
                  onClick={() => setFilter(filter === topic.key ? "all" : topic.key)}
                  label={topic.title}
                  count={topic.faqs.length}
                  tint={accent.tint}
                  acc={accent.acc}
                  dot={accent.dot}
                />
              );
            })}
          </div>
        </div>
      </div>

      {q && (
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400" aria-live="polite">
          {shown} {shown === 1 ? t("results.result") : t("results.results")} {t("results.for")}{" "}
          <span className="font-semibold text-zinc-800 dark:text-zinc-200">“{query.trim()}”</span>
        </p>
      )}

      {visibleTopics.length === 0 ? (
        <div className="mt-10 rounded-3xl bg-muted px-6 py-12 text-center">
          <p className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-50">
            {t("noResults")}
          </p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {t("noResultsDescription")}
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-16 sm:space-y-24">
          {visibleTopics.map((topic) => {
            const accent = TOPIC_ACCENTS[topic.key];
            return (
              <section
                key={topic.key}
                aria-labelledby={`topic-${topic.key}`}
                className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
              >
                <div className="self-start lg:sticky lg:top-60">
                  <h2
                    id={`topic-${topic.key}`}
                    className={cn(
                      "display-wide text-balance text-2xl font-extrabold leading-tight tracking-[-0.03em] sm:text-3xl",
                      accent.acc
                    )}
                  >
                    {topic.title}
                  </h2>
                  <Link
                    href={topic.hubHref}
                    className={cn(
                      "mt-1 inline-flex min-h-11 items-center font-semibold underline decoration-current/30 underline-offset-4 hover:decoration-current",
                      accent.acc
                    )}
                  >
                    {topic.hubLabel}
                  </Link>
                </div>

                <div className="space-y-2">
                  {topic.visible.map((faq) => (
                    <FaqItem key={faq.id} faq={faq} topic={topic.key} className="scroll-mt-60" />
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

function FilterPill({
  active,
  onClick,
  label,
  count,
  tint,
  acc,
  dot,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  tint: string;
  acc: string;
  dot?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-zellige/50",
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
