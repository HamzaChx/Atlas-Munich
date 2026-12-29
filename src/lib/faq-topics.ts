// ============================================
// Atlas Munich – FAQ topics
//
// Groups questions by the `categoryKey` they carry (see src/data/faqs.ts), with
// a "general" bucket for the few that have none: first weeks on /faq, halal
// food on /guides.
// ============================================

import type { CategoryKey, FAQ } from "@/types";

export type FaqTopicKey = CategoryKey | "general";

export interface FaqTopicGroup {
  key: FaqTopicKey;
  faqs: FAQ[];
}

/**
 * Groups preserve first-appearance order, e.g. if a hub's first FAQ is
 * `kvr-residence`, that card leads. The `general` catch-all always reads
 * last regardless of where its questions fall in the source array, since
 * it is a fallback bucket rather than a real topic.
 */
export function groupFaqsByTopic(faqs: FAQ[]): FaqTopicGroup[] {
  const order: FaqTopicKey[] = [];
  const buckets = new Map<FaqTopicKey, FAQ[]>();

  for (const faq of faqs) {
    const key: FaqTopicKey = faq.categoryKey ?? "general";
    if (!buckets.has(key)) {
      buckets.set(key, []);
      order.push(key);
    }
    buckets.get(key)!.push(faq);
  }

  const sortedKeys: FaqTopicKey[] = order.filter((key) => key !== "general");
  if (buckets.has("general")) sortedKeys.push("general");

  return sortedKeys.map((key) => ({ key, faqs: buckets.get(key)! }));
}
