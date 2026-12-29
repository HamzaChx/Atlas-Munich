"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { LayoutGrid, TreeDeciduous } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ExplorerTopic } from "@/lib/guide-tree-server";
import type { CategoryKey } from "@/types";
import { GuideCanvas } from "./GuideCanvas";
import { GuideList } from "./GuideList";
import { GuideSearch } from "./GuideSearch";

type View = "tree" | "list";
const STORAGE_KEY = "atlas:lifestyle-view";

/** What the URL hash points at (`#<topic>` or `#<guide-slug>`): both views
    mark it, and the list narrows itself to a topic. */
export interface GuideTarget {
  topic: CategoryKey | null;
  guide: string | null;
}

const NOWHERE: GuideTarget = { topic: null, guide: null };

function readHash(topics: ExplorerTopic[]): GuideTarget {
  let key = window.location.hash.slice(1);
  try {
    key = decodeURIComponent(key);
  } catch {
    /* A stray % in the hash: it matches nothing anyway. */
  }
  for (const topic of topics) {
    if (topic.key === key) return { topic: topic.key, guide: null };
    if (topic.guides.some((guide) => guide.slug === key)) return { topic: topic.key, guide: key };
  }
  return NOWHERE;
}

/**
 * Every guide in two views over the same data, each with all of them on show
 * and one click from any: the tree (default), and a plain list of cards with
 * summaries. The choice is remembered on this device only.
 *
 * The search is shared. `?q=` from the header's search pill or the sitelinks
 * search box seeds it. That and the hash are read from `location` after
 * mount, because `useSearchParams` would opt /guides out of prerendering.
 */
export function LifestyleGuides({ topics }: { topics: ExplorerTopic[] }) {
  const t = useTranslations("hubs.explorer");
  const [view, setView] = React.useState<View>("tree");
  const [initialQuery, setInitialQuery] = React.useState("");
  const [target, setTarget] = React.useState<GuideTarget>(NOWHERE);
  const viewRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    try {
      /* "outline" is what the list replaced. */
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "list" || stored === "outline") setView("list");
    } catch {
      /* Storage blocked: stay on the tree. */
    }
    const q = new URLSearchParams(window.location.search).get("q")?.trim();
    if (q) setInitialQuery(q);
  }, []);

  React.useEffect(() => {
    const arrive = () => {
      const next = readHash(topics);
      setTarget(next);
      if (!next.topic) return;
      /* Two frames: the stage has to be measured and laid out first. */
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const root = viewRef.current;
          const mark =
            root?.querySelector(
              next.guide ? `[data-guide="${next.guide}"]` : `[data-topic="${next.topic}"]`
            ) ?? root;
          mark?.scrollIntoView({ block: "center", behavior: "auto" });
        })
      );
    };
    arrive();
    window.addEventListener("hashchange", arrive);
    return () => window.removeEventListener("hashchange", arrive);
  }, [topics]);

  const choose = (next: View) => {
    setView(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* Not remembered, still switched. */
    }
  };

  const chooseTopic = (topic: CategoryKey | null) => {
    setTarget({ topic, guide: null });
    const { pathname, search } = window.location;
    window.history.replaceState(
      window.history.state,
      "",
      topic ? `#${topic}` : `${pathname}${search}`
    );
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <GuideSearch key={initialQuery} topics={topics} initialQuery={initialQuery} />
        <div
          role="group"
          aria-label={t("viewLabel")}
          className="flex h-12 shrink-0 items-center rounded-full bg-muted p-1 text-sm font-semibold"
        >
          {(["tree", "list"] as const).map((option) => {
            const Icon = option === "tree" ? TreeDeciduous : LayoutGrid;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={view === option}
                onClick={() => choose(option)}
                className={cn(
                  "flex h-full items-center gap-2 rounded-full px-4 outline-none transition-[background-color,color,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-zellige/50",
                  view === option
                    ? "bg-tint-green text-acc-green"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                )}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                {option === "tree" ? t("viewTree") : t("viewList")}
              </button>
            );
          })}
        </div>
      </div>

      <div ref={viewRef}>
        {view === "tree" ? (
          <GuideCanvas topics={topics} target={target} />
        ) : (
          <GuideList topics={topics} target={target} onTopic={chooseTopic} />
        )}
      </div>
    </>
  );
}
