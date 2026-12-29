"use client";

// ============================================
// Atlas Munich – a guide's own questions
//
// A guide carries a handful of questions, so they are listed where the reader
// already is instead of behind a sheet. Every answer is in the prerendered
// HTML, and `/guides/x#faq-kvr-3` opens its question once mounted.
// ============================================

import * as React from "react";

import type { CategoryKey, FAQ } from "@/types";
import { FaqItem } from "./FaqItem";

export function GuideFaqEntry({ faqs, topic }: { faqs: FAQ[]; topic: CategoryKey }) {
  React.useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!faqs.some((faq) => faq.id === id)) return;
      const el = document.getElementById(id);
      if (!(el instanceof HTMLDetailsElement)) return;
      el.open = true;
      requestAnimationFrame(() => el.scrollIntoView({ block: "center" }));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [faqs]);

  return (
    <div className="space-y-2">
      {faqs.map((faq) => (
        <FaqItem key={faq.id} faq={faq} topic={topic} className="scroll-mt-28" />
      ))}
    </div>
  );
}
