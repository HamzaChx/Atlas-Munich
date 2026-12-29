import { CATEGORY_ACCENTS } from "./category-accents";
import type { FaqTopicKey } from "./faq-topics";

export const TOPIC_ACCENTS: Record<FaqTopicKey, { acc: string; pale: string }> = {
  ...CATEGORY_ACCENTS,
  general: { acc: "text-zinc-800", pale: "var(--muted)" },
};
