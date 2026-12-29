"use client";

// ============================================
// Atlas Munich – search over the guides page
//
// A combobox shared by both views. Every result is a link: a guide opens its
// page, a section opens the page at that section.
// ============================================

import * as React from "react";
import { useTranslations } from "next-intl";
import { Search, X } from "lucide-react";

import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { CATEGORY_ACCENTS } from "@/lib/category-accents";
import type { ExplorerTopic } from "@/lib/guide-tree-server";

/** Case- and accent-insensitive, so "demenagement" finds "déménagement". */
const fold = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const wordsOf = (query: string) => fold(query).split(/\s+/).filter(Boolean);

/**
 * Every word of the query appears somewhere across the fields, in any order,
 * accent- and case-folded; the header search pill sends free text to
 * /guides?q=. `context` may supply some of the words but not all of them, so
 * "residence permit documents" finds that section of the permit guide
 * while "residence permit" does not list every section in it.
 */
function matches(query: string, fields: string[], context: string[] = []): boolean {
  const words = wordsOf(query);
  const own = fold(fields.join(" "));
  const around = fold(context.join(" "));
  return (
    words.every((word) => own.includes(word) || around.includes(word)) &&
    words.some((word) => !around.includes(word))
  );
}

function Highlight({ text, query }: { text: string; query: string }) {
  const at = fold(text).indexOf(fold(query));
  if (!query || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-[3px] bg-tint-saffron px-0.5 text-inherit">
        {text.slice(at, at + query.length)}
      </mark>
      {text.slice(at + query.length)}
    </>
  );
}

interface Hit {
  href: string;
  label: string;
  context: string;
  dot: string;
}

const MOST = 8;

/** Guides first, then the sections inside them. */
function findHits(topics: ExplorerTopic[], query: string): Hit[] {
  if (!query) return [];
  const guides: Hit[] = [];
  const sections: Hit[] = [];
  for (const topic of topics) {
    const { dot } = CATEGORY_ACCENTS[topic.key];
    for (const guide of topic.guides) {
      const names = [guide.title, guide.label];
      if (matches(query, [guide.title, guide.label, guide.summary, topic.title]))
        guides.push({ href: guide.href, label: guide.title, context: topic.title, dot });
      for (const section of guide.sections) {
        const context = `${topic.title} · ${guide.label}`;
        if (matches(query, [section.label, section.title, section.excerpt], names))
          sections.push({ href: section.href, label: section.label, context, dot });
        for (const child of section.children)
          if (matches(query, [child.label], names))
            sections.push({ href: child.href, label: child.label, context, dot });
      }
    }
  }
  return [...guides, ...sections].slice(0, MOST);
}

export function GuideSearch({
  topics,
  initialQuery,
}: {
  topics: ExplorerTopic[];
  /** Seeds the search, e.g. from /guides?q= (the header search pill). */
  initialQuery: string;
}) {
  const t = useTranslations("hubs.explorer");
  const router = useRouter();
  const [query, setQuery] = React.useState(initialQuery);
  const [open, setOpen] = React.useState(Boolean(initialQuery));
  const [active, setActive] = React.useState(0);
  const trimmed = query.trim();
  const expanded = open && trimmed.length > 0;
  const hits = React.useMemo(() => findHits(topics, trimmed), [topics, trimmed]);

  return (
    <div
      className="relative w-full sm:w-96"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500 dark:text-zinc-400"
      />
      <input
        type="search"
        role="combobox"
        aria-expanded={expanded}
        aria-controls="guide-search-results"
        aria-activedescendant={expanded && hits[active] ? `guide-hit-${active}` : undefined}
        aria-label={t("search")}
        placeholder={t("search")}
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
          setActive(0);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            setActive((i) => Math.max(0, Math.min(i + 1, hits.length - 1)));
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActive((i) => Math.max(i - 1, 0));
          } else if (event.key === "Enter") {
            event.preventDefault();
            if (expanded && hits[active]) router.push(hits[active].href);
          } else if (event.key === "Escape" && query) {
            event.preventDefault();
            setQuery("");
          }
        }}
        className="h-12 w-full rounded-full bg-muted pl-11 pr-10 text-base text-zinc-900 outline-none placeholder:text-zinc-600 focus-visible:ring-2 focus-visible:ring-zellige/50 dark:text-zinc-50 dark:placeholder:text-zinc-400 [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label={t("clear")}
          className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-muted hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}

      {expanded && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl bg-card p-1.5 shadow-[0_2px_4px_rgb(0_0_0/0.04),0_16px_40px_-12px_rgb(0_0_0/0.22)] ring-1 ring-zinc-900/[0.06] animate-in fade-in slide-in-from-top-1 dark:ring-border">
          {hits.length > 0 ? (
            <div id="guide-search-results" role="listbox" aria-label={t("search")}>
              {hits.map((hit, i) => (
                <Link
                  key={hit.href}
                  id={`guide-hit-${i}`}
                  href={hit.href}
                  role="option"
                  aria-selected={i === active}
                  tabIndex={-1}
                  onMouseEnter={() => setActive(i)}
                  className={cn(
                    "flex items-start gap-3 rounded-xl px-3 py-2.5 outline-none",
                    i === active && "bg-muted"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", hit.dot)}
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      <Highlight text={hit.label} query={trimmed} />
                    </span>
                    <span className="block truncate text-xs text-zinc-500 dark:text-zinc-400">
                      {hit.context}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div id="guide-search-results" className="px-3 py-2.5 text-sm">
              <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                {t("noMatches", { query: trimmed })}
              </p>
              <p className="mt-1 text-zinc-500 dark:text-zinc-400">
                {t("noMatchesHint")}{" "}
                <Link
                  href="/chat"
                  className="font-semibold text-acc-blue underline-offset-4 hover:underline"
                >
                  {t("askZellija")}
                </Link>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
