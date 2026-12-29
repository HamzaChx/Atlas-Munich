"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";

interface ReadingProgressProps {
  /** Flat fill, the guide's topic colour. */
  fill: string;
  /** When set, fires a one-time analytics event per read-depth milestone. */
  guideSlug?: string;
}

const MILESTONES = [50, 100];

export function ReadingProgress({ fill, guideSlug }: ReadingProgressProps) {
  const [progress, setProgress] = useState(0);
  const firedMilestonesRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);

      if (!guideSlug) return;
      for (const milestone of MILESTONES) {
        if (pct >= milestone && !firedMilestonesRef.current.has(milestone)) {
          firedMilestonesRef.current.add(milestone);
          track("guide_read_depth", { guide: guideSlug, milestone });
        }
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, [guideSlug]);

  return (
    <div className="no-print pointer-events-none fixed inset-x-0 top-0 z-50 h-1">
      <div
        className={`h-full ${fill} transition-[width] duration-75`}
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
