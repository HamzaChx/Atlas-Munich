"use client";

// ============================================
// Atlas Munich – the reader's ticks on a guide's checklist
//
// Ticks live in this browser only, keyed by document id so they survive a
// language switch. If storage is blocked they last for the visit.
// ============================================

import * as React from "react";
import type { GuideDocument } from "@/types";
import { neededPapers } from "@/lib/guide-text";

const CHECKLIST_PREFIX = "atlas:dossier:";
const ACTIVITY_PREFIX = "atlas:dossier-activity:";
const CHANGE_EVENT = "atlas:checklist-change";
const storageKey = (slug: string) => CHECKLIST_PREFIX + slug;
const temporaryTicks = new Map<string, Set<string>>();
const temporaryActivity = new Map<string, number>();

function readActivity(slug: string): number {
  const temporary = temporaryActivity.get(slug);
  if (temporary !== undefined) return temporary;
  try {
    const value = Number(window.localStorage.getItem(ACTIVITY_PREFIX + slug));
    return Number.isFinite(value) ? value : 0;
  } catch {
    return 0;
  }
}

export function readTicks(slug: string, validIds: string[]): Set<string> {
  const temporary = temporaryTicks.get(slug);
  if (temporary) return new Set(validIds.filter((id) => temporary.has(id)));
  try {
    const raw = window.localStorage.getItem(storageKey(slug));
    const ids: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(ids)) return new Set();
    return new Set(ids.filter((id): id is string => validIds.includes(id)));
  } catch {
    return new Set();
  }
}

export function writeTicks(slug: string, ticks: Set<string>) {
  try {
    if (ticks.size === 0) window.localStorage.removeItem(storageKey(slug));
    else window.localStorage.setItem(storageKey(slug), JSON.stringify([...ticks]));
    temporaryTicks.delete(slug);
  } catch {
    temporaryTicks.set(slug, new Set(ticks));
  }

  const lastChanged = ticks.size > 0 ? Date.now() : 0;
  try {
    if (lastChanged) window.localStorage.setItem(ACTIVITY_PREFIX + slug, String(lastChanged));
    else window.localStorage.removeItem(ACTIVITY_PREFIX + slug);
    temporaryActivity.delete(slug);
  } catch {
    temporaryActivity.set(slug, lastChanged);
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

interface ChecklistGuide {
  slug: string;
  documents: readonly GuideDocument[];
}

export interface ChecklistProgress {
  done: number;
  total: number;
}

export function useChecklistOverview(guides: readonly ChecklistGuide[]) {
  const [overview, setOverview] = React.useState<{
    progress: Record<string, ChecklistProgress>;
    resume: string | undefined;
  }>({ progress: {}, resume: undefined });

  React.useEffect(() => {
    function refresh() {
      const progress: Record<string, ChecklistProgress> = {};
      for (const { slug, documents } of guides) {
        const ticks = readTicks(
          slug,
          documents.map(({ id }) => id)
        );
        if (!ticks.size) continue;
        const needed = neededPapers({ dossier: { documents } });
        progress[slug] = {
          done: needed.filter((id) => ticks.has(id)).length,
          total: needed.length,
        };
      }
      const resume = Object.entries(progress)
        .filter(([, { done, total }]) => done < total)
        .map(([slug]) => ({ slug, lastChanged: readActivity(slug) }))
        .sort((a, b) => b.lastChanged - a.lastChanged)[0]?.slug;
      setOverview({ progress, resume });
    }
    function onStorage(event: StorageEvent) {
      if (
        event.key === null ||
        event.key.startsWith(ACTIVITY_PREFIX) ||
        event.key.startsWith(CHECKLIST_PREFIX)
      ) {
        refresh();
      }
    }

    refresh();
    window.addEventListener(CHANGE_EVENT, refresh);
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener(CHANGE_EVENT, refresh);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", refresh);
    };
  }, [guides]);

  return overview;
}

/** Shares the same saved checks on map cards and full guides. */
export function useGuideChecklist(slug: string, documentIds: readonly string[]) {
  const identity = JSON.stringify([slug, documentIds]);
  const [snapshot, setSnapshot] = React.useState<{ identity: string; ticks: Set<string> }>();
  const ticks = snapshot?.identity === identity ? snapshot.ticks : new Set<string>();

  React.useEffect(() => {
    const [guide, ids] = JSON.parse(identity) as [string, string[]];
    const restore = () => setSnapshot({ identity, ticks: readTicks(guide, ids) });
    restore();
    function onStorage(event: StorageEvent) {
      if (event.key === storageKey(guide) || event.key === null) restore();
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [identity]);

  function save(next: Set<string>) {
    setSnapshot({ identity, ticks: next });
    writeTicks(slug, next);
  }

  return {
    ticks,
    toggle(id: string) {
      const next = new Set(ticks);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      save(next);
    },
    clear: () => save(new Set<string>()),
  };
}

/** How many of a guide's needed papers are ticked. Zero until mounted. */
export function useChecklistDone(slug: string, needed: string[]): number {
  const [done, setDone] = React.useState(0);
  const ids = needed.join("|");
  React.useEffect(() => {
    setDone(readTicks(slug, ids.split("|")).size);
  }, [slug, ids]);
  return done;
}
