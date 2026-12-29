"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { SquaresFourIcon, TreeIcon } from "@phosphor-icons/react/dist/ssr";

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
 * and one click from any: the tree and a scannable list of cards with
 * summaries. The choice is remembered on this device only.
 *
 * The search is shared. `?q=` from the header's search pill or the sitelinks
 * search box seeds it. That and the hash are read from `location` after
 * mount, because `useSearchParams` would opt /guides out of prerendering.
 */
export function LifestyleGuides({ topics }: { topics: ExplorerTopic[] }) {
  const t = useTranslations("hubs.explorer");
  const [view, setView] = React.useState<View>("list");
  const [initialQuery, setInitialQuery] = React.useState("");
  const [target, setTarget] = React.useState<GuideTarget>(NOWHERE);
  const viewRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "tree") setView("tree");
    } catch {
      /* Storage blocked: stay on the list. */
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
          if (mark === root) {
            // A filtered list opens with its controls and first result in view.
            window.scrollTo({ top: 0, behavior: "instant" });
          } else {
            mark?.scrollIntoView({ block: "center", inline: "center" });
          }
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
      <div className="mb-3 flex items-center gap-2 sm:mb-5">
        <GuideSearch key={initialQuery} topics={topics} initialQuery={initialQuery} />
        <div role="group" aria-label={t("viewLabel")} className="atlas-switch">
          {(["list", "tree"] as const).map((option) => {
            const Icon = option === "tree" ? TreeIcon : SquaresFourIcon;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={view === option}
                onClick={() => choose(option)}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                <span className="max-sm:sr-only">
                  {option === "tree" ? t("viewTree") : t("viewList")}
                </span>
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
