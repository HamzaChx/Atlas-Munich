"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Box, List, Route, TreeDeciduous } from "lucide-react";

import { Neighborhood } from "@/components/guides/neighborhood/Neighborhood";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import type { ExplorerTopic } from "@/lib/guide-tree-server";
import type { CategoryKey } from "@/types";
import { GuideCanvas } from "./GuideCanvas";
import { GuideList } from "./GuideList";
import { GuideSearch } from "./GuideSearch";

type View = "map" | "route" | "list" | "tree";
const icons = { map: Box, route: Route, list: List, tree: TreeDeciduous };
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

/** The URL hash targets the same topic or guide in every Guides view. */
export function LifestyleGuides({ topics }: { topics: ExplorerTopic[] }) {
  const t = useTranslations("hubs.explorer");
  const mapCopy = useTranslations("neighborhood");
  const [view, setView] = React.useState<View>("map");
  const [mapAvailable, setMapAvailable] = React.useState(true);
  const [initialQuery, setInitialQuery] = React.useState("");
  const [query, setQuery] = React.useState("");
  const [target, setTarget] = React.useState<GuideTarget>(NOWHERE);
  const viewRef = React.useRef<HTMLDivElement>(null);
  const shown = view === "map" && !mapAvailable ? "list" : view;
  const isNeighborhood = shown === "map" || shown === "route";

  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "tree" || stored === "list") setView(stored);
    } catch {
      /* Browsing works with storage disabled. */
    }
    const q = new URLSearchParams(window.location.search).get("q")?.trim();
    if (q) {
      setInitialQuery(q);
      setQuery(q);
    }
  }, []);

  React.useEffect(() => {
    const arrive = () => setTarget(readHash(topics));
    arrive();
    window.addEventListener("hashchange", arrive);
    return () => window.removeEventListener("hashchange", arrive);
  }, [topics]);

  React.useEffect(() => {
    if (isNeighborhood || !target.topic) return;
    const frame = requestAnimationFrame(() => {
      const key = target.guide
        ? `[data-guide="${target.guide}"]`
        : `[data-topic="${target.topic}"]`;
      const mark = viewRef.current?.querySelector(key);
      mark?.scrollIntoView({ block: "nearest", inline: "center" });
    });
    return () => cancelAnimationFrame(frame);
  }, [isNeighborhood, shown, target]);

  function chooseTarget(next: GuideTarget) {
    setTarget(next);
    const { pathname, search } = window.location;
    const key = next.guide ?? next.topic;
    window.history.replaceState(window.history.state, "", key ? `#${key}` : `${pathname}${search}`);
  }

  function choose(next: View) {
    if (next === view) return;
    setView(next);
    if (next === "route") {
      chooseTarget(NOWHERE);
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* The view can still be switched for this visit. */
    }
  }

  const labels = {
    map: mapCopy("map"),
    route: mapCopy("route"),
    list: mapCopy("list"),
    tree: t("viewTree"),
  };
  const views: View[] = isNeighborhood
    ? ["map", "route", "list"]
    : ["map", "route", "list", "tree"];
  const toolbar = (
    <div
      className={cn(
        "flex gap-2",
        isNeighborhood ? "flex-col" : "flex-col sm:flex-row sm:items-center"
      )}
    >
      <div
        role="group"
        aria-label={mapCopy("viewLabel")}
        className="flex flex-wrap gap-1 self-start rounded-xl bg-ground/70 p-1"
      >
        {views.map((option) => {
          const Icon = icons[option];
          return (
            <button
              key={option}
              type="button"
              disabled={option === "map" && !mapAvailable}
              aria-pressed={shown === option}
              className={cn(
                "inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-sm font-bold text-foreground disabled:opacity-50",
                shown === option && "bg-card text-zellige shadow-sm"
              )}
              onClick={() => choose(option)}
            >
              <Icon aria-hidden="true" className="size-3.5 max-[375px]:hidden" />
              {labels[option]}
            </button>
          );
        })}
      </div>
      <GuideSearch key={initialQuery} topics={topics} query={query} onQueryChange={setQuery} />
    </div>
  );

  return (
    <>
      {isNeighborhood ? (
        <Neighborhood
          topics={topics}
          target={target}
          route={shown === "route"}
          mapAvailable={mapAvailable}
          onTarget={chooseTarget}
          onUnavailable={() => setMapAvailable(false)}
          toolbar={toolbar}
        />
      ) : (
        <>
          <div className="mb-4">{toolbar}</div>
          <div ref={viewRef}>
            {shown === "tree" ? (
              <GuideCanvas topics={topics} target={target} />
            ) : (
              <GuideList
                topics={topics}
                target={target}
                onTopic={(topic) => chooseTarget({ topic, guide: null })}
              />
            )}
          </div>
        </>
      )}
      <noscript>
        <ul className="mt-4 grid list-disc gap-2 pl-5">
          {topics.flatMap(({ guides }) =>
            guides.map((guide) => (
              <li key={guide.slug}>
                <Link className="underline" href={guide.href}>
                  {guide.title}
                </Link>
              </li>
            ))
          )}
        </ul>
      </noscript>
    </>
  );
}
