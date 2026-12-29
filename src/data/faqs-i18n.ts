// ============================================
// FAQ locale overlay
//
// Same arrangement as guides-i18n.ts: faqs.ts is the English source of truth
// and owns every non-text field; faqs.fr.ts / faqs.de.ts carry only the prose,
// keyed by id. A missing entry falls back to English instead of blanking.
// ============================================

import type { FAQ, FaqTranslation } from "@/types";

export async function loadFaqOverlay(
  locale: string
): Promise<Record<string, FaqTranslation> | null> {
  if (locale === "fr") return (await import("./faqs.fr")).faqTranslations;
  if (locale === "de") return (await import("./faqs.de")).faqTranslations;
  return null;
}

export async function localizeFaqs(faqs: FAQ[], locale: string): Promise<FAQ[]> {
  const overlay = await loadFaqOverlay(locale);
  if (!overlay) return faqs;
  return faqs.map((faq) => ({ ...faq, ...overlay[faq.id] }));
}
