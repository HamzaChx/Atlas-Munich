"use client";

// ============================================
// Atlas Munich – search over the guides page
//
// A combobox shared by both views. Every result is a link: a guide opens its
// page, a section opens the page at that section.
// ============================================

import * as React from "react";
import { track } from "@vercel/analytics";
import { setGuideSearchDraft } from "@/components/chatbot/chat-seed";
import { useTranslations } from "next-intl";
import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react/dist/ssr";

import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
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
}

const MOST = 8;

/** Guides first, then the sections inside them. */
function findHits(topics: ExplorerTopic[], query: string): Hit[] {
  if (!query) return [];
  const guides: Hit[] = [];
  const sections: Hit[] = [];
  for (const topic of topics) {
    for (const guide of topic.guides.flatMap((guide) => [guide, ...guide.children])) {
      const names = [guide.title, guide.label];
      if (
        matches(query, [
          guide.title,
          guide.label,
          guide.summary,
          topic.title,
          topic.description,
          ...guide.documents.map(({ label }) => label),
        ])
      ) {
        guides.push({ href: guide.href, label: guide.title, context: topic.title });
      }
      for (const section of guide.sections) {
        const context = `${topic.title} · ${guide.label}`;
        if (matches(query, [section.label, section.title, section.excerpt], names))
          sections.push({ href: section.href, label: section.label, context });
        for (const child of section.children)
          if (matches(query, [child.label], names))
            sections.push({ href: child.href, label: child.label, context });
      }
    }
  }
  return [...guides, ...sections].slice(0, MOST);
}

export function GuideSearch({
  topics,
  query,
  onQueryChange,
}: {
  topics: ExplorerTopic[];
  query: string;
  onQueryChange: (value: string) => void;
}) {
  const t = useTranslations("hubs.explorer");
  const nav = useTranslations("nav");
  const ask = useTranslations("guideAsk");
  const router = useRouter();
  const [open, setOpen] = React.useState(Boolean(query));
  const [active, setActive] = React.useState(0);
  const trimmed = query.trim();
  const expanded = open && trimmed.length > 0;
  const hits = React.useMemo(() => findHits(topics, trimmed), [topics, trimmed]);

  return (
    <div
      className="relative min-w-0 flex-1 sm:max-w-lg"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <MagnifyingGlassIcon
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
      />
      <input
        type="search"
        role="combobox"
        aria-expanded={expanded}
        aria-controls="guide-search-results"
        aria-activedescendant={expanded && hits[active] ? `guide-hit-${active}` : undefined}
        aria-label={t("search")}
        placeholder={nav("search")}
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          onQueryChange(event.target.value);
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
            onQueryChange("");
          }
        }}
        className="atlas-search pl-11 pr-10 [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button
          type="button"
          onClick={() => onQueryChange("")}
          aria-label={t("clear")}
          className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-muted hover:text-zinc-700"
        >
          <XIcon className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}

      {expanded && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl bg-card p-1.5 shadow-[0_2px_4px_rgb(0_0_0/0.04),0_16px_40px_-12px_rgb(0_0_0/0.22)] ring-1 ring-zinc-900/[0.06] animate-in fade-in slide-in-from-top-1">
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
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-zinc-900">
                      <Highlight text={hit.label} query={trimmed} />
                    </span>
                    <span className="block truncate text-xs text-zinc-500">{hit.context}</span>
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div id="guide-search-results" className="px-3 py-2.5 text-sm">
              <p className="font-semibold text-zinc-900">{t("noMatches", { query: trimmed })}</p>
              <p className="mt-1 text-zinc-500">
                {t("noMatchesHint")}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setGuideSearchDraft(trimmed);
                    track("guide_ask_open", { placement: "search" });
                    router.push("/chat?from=search");
                  }}
                  className="inline-flex min-h-11 items-center font-semibold text-acc-blue underline-offset-4 hover:underline"
                >
                  {ask("search")}
                </button>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
