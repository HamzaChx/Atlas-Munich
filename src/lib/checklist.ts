"use client";

// ============================================
// Atlas Munich – the reader's ticks on a guide's checklist
//
// Ticks live in this browser only, keyed by document id so they survive a
// language switch. If storage is blocked they last for the visit.
// ============================================

import * as React from "react";

const storageKey = (slug: string) => `atlas:dossier:${slug}`;

export function readTicks(slug: string, validIds: string[]): Set<string> {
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
  } catch {
    // Private mode or blocked storage: ticks last for this visit only.
  }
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
