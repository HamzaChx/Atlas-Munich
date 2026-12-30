"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Box, TreeDeciduous } from "lucide-react";

import { Neighborhood } from "@/components/guides/neighborhood/Neighborhood";
import { findStationTopic } from "@/components/guides/neighborhood/catalog";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import type { ExplorerTopic } from "@/lib/guide-tree-server";
import type { CategoryKey } from "@/types";
import { GuideCanvas } from "./GuideCanvas";
import { GuideSearch } from "./GuideSearch";

type View = "map" | "tree";
const icons = { map: Box, tree: TreeDeciduous };
const STORAGE_KEY = "atlas:lifestyle-view";

/** A guide or topic targeted by a URL hash in either view. */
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
    if (
      topic.guides.some(
        (guide) => guide.slug === key || guide.children.some((child) => child.slug === key)
      )
    ) {
      return { topic: topic.key, guide: key };
    }
  }
  const stationTopic = findStationTopic(key);
  if (stationTopic) return { topic: stationTopic, guide: key };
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
  const switchRef = React.useRef<HTMLDivElement>(null);
  const focusSwitch = React.useRef(false);
  const shown = mapAvailable ? view : "tree";
  const isNeighborhood = shown === "map";

  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "tree") setView(stored);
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
      const mark =
        (target.guide ? viewRef.current?.querySelector(`[data-guide="${target.guide}"]`) : null) ??
        viewRef.current?.querySelector(`[data-topic="${target.topic}"]`);
      mark?.scrollIntoView({ block: "nearest", inline: "center" });
    });
    return () => cancelAnimationFrame(frame);
  }, [isNeighborhood, shown, target]);

  React.useLayoutEffect(() => {
    if (!focusSwitch.current) return;
    focusSwitch.current = false;
    switchRef.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({
      preventScroll: true,
    });
  }, [shown]);

  function chooseTarget(next: GuideTarget) {
    setTarget(next);
    const { pathname, search } = window.location;
    const key = next.guide ?? next.topic;
    window.history.replaceState(window.history.state, "", key ? `#${key}` : `${pathname}${search}`);
  }

  function choose(next: View) {
    if (next === shown) return;
    focusSwitch.current = true;
    setView(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* The view can still be switched for this visit. */
    }
  }

  const labels = {
    map: mapCopy("map"),
    tree: t("viewTree"),
  };
  const views: View[] = ["map", "tree"];
  const toolbar = (
    <div
      className={cn(
        "flex gap-2",
        isNeighborhood ? "flex-col" : "flex-col sm:flex-row sm:items-center"
      )}
    >
      <div
        ref={switchRef}
        role="group"
        aria-label={mapCopy("viewLabel")}
        className={cn(
          "flex flex-wrap gap-1 self-start rounded-xl bg-ground/70 p-1",
          isNeighborhood && "max-[860px]:hidden"
        )}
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
          onTarget={chooseTarget}
          onUnavailable={() => setMapAvailable(false)}
          toolbar={toolbar}
        />
      ) : (
        <>
          <div className="mb-4">{toolbar}</div>
          <div ref={viewRef}>
            <GuideCanvas topics={topics} target={target} />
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
