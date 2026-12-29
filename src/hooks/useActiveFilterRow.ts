"use client";

import { useEffect, useRef } from "react";

/** Reveal the selected pill after a deep link without moving the page vertically. */
export function useActiveFilterRow(key: string | null) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = ref.current;
    const active = row?.querySelector('[aria-pressed="true"]');
    if (!row || !active || row.scrollWidth <= row.clientWidth) return;
    const rect = active.getBoundingClientRect();
    row.scrollLeft +=
      rect.left - row.getBoundingClientRect().left - (row.clientWidth - rect.width) / 2;
  }, [key]);
  return ref;
}
