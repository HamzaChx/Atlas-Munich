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

/** How many of a guide's needed papers are ticked. Zero until mounted. */
export function useChecklistDone(slug: string, needed: string[]): number {
  const [done, setDone] = React.useState(0);
  const ids = needed.join("|");
  React.useEffect(() => {
    setDone(readTicks(slug, ids.split("|")).size);
  }, [slug, ids]);
  return done;
}
