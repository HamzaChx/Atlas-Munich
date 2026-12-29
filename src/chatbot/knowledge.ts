// ============================================
// Atlas Munich – what the assistants know
//
// The specialists used to carry their own copies of figures and deadlines,
// typed into their prompts, and those copies went stale while the guides were
// being corrected. Now a specialist is handed the text of the guides they own,
// read from the same data the website shows, so a fact is corrected once.
//
// Never add a figure, deadline, address or phone number to a persona's prompt.
// Put it in a guide, with a source, and it arrives here by itself.
// ============================================

import { guides, isOverview } from "@/data/guides";
import { sectionBody } from "@/lib/guide-text";
import type { CategoryKey, Guide } from "@/types";
import type { ChatbotType } from "./types";

const OWNED_CATEGORIES: Partial<Record<ChatbotType, CategoryKey[]>> = {
  riad: ["rent-housing"],
  dalilah: ["kvr-residence", "career"],
  ilham: ["university-life"],
  loubna: ["health-insurance"],
};

function guideAsText(guide: Guide): string {
  const lines = [
    `<guide path="/guides/${guide.slug}" title="${guide.title}" checked="${guide.lastVerified}" source="${guide.primarySource.url}">`,
  ];
  if (guide.dossier) {
    lines.push("Key facts:", ...guide.dossier.facts.map((fact) => `- ${fact.value}`));
    lines.push(
      "Documents:",
      ...guide.dossier.documents.map(
        (document) =>
          `- ${document.label}${document.optional ? " (if it applies)" : ""}${document.note ? `: ${document.note}` : ""}`
      )
    );
    if (guide.dossier.action) {
      lines.push(
        `Official starting point: [${guide.dossier.action.title}](${guide.dossier.action.url})`
      );
    }
  }
  for (const update of guide.updates ?? []) {
    lines.push(
      `Change ${update.from ? `from ${update.from}` : "announced, not in force yet"}: ${update.text}`
    );
  }
  for (const section of guide.sections) {
    lines.push(`## ${section.title}`, sectionBody(section));
    for (const sub of section.subsections ?? []) lines.push(`### ${sub.title}`, sub.content);
  }
  for (const faq of guide.faqs ?? []) lines.push(`Q: ${faq.question}`, `A: ${faq.answer}`);
  if (guide.resources?.length) {
    lines.push(
      "Links you may give:",
      ...guide.resources.map((resource) => `- [${resource.title}](${resource.url})`)
    );
  }
  lines.push("</guide>");
  return lines.join("\n");
}

/** The guides a persona owns, as prompt text. Empty for those who own none. */
export function buildVerifiedKnowledge(chatbotType: ChatbotType): string {
  const owned = OWNED_CATEGORIES[chatbotType];
  if (!owned) return "";
  const text = guides
    // An overview only lists its tasks, and those are all here in full.
    .filter((guide) => owned.includes(guide.categoryKey) && !isOverview(guide))
    .map(guideAsText)
    .join("\n\n");

  return `
<verified-guides>
These are Atlas Munich's own guides on your topics. "checked" is the date their facts were last compared with the official source.

${text}
</verified-guides>

<how-to-use-facts>
- Every amount, deadline, address, phone number, opening rule and legal claim you give must come from <verified-guides>, <retrieved-grounding>, a searchGuidesAndFaqs result, an official page found with webSearch, or from what the user told you. General knowledge is fine for explaining, comforting, translating and structuring, never for a figure or a rule.
- For a question outside your guides (another office, transport, banking, work, housing, health), look in <retrieved-grounding>, and if it is not there call searchGuidesAndFaqs once, immediately, without asking first.
- If none of these has the answer and webSearch is available this turn, check the official page with it. Otherwise say plainly that Atlas Munich has not verified this, name the office or organisation that would know, and call showWhatsAppFallback. Do not guess.
- When one guide answers the question, call citeGuide with its slug so the user can open it.
- If a guide was checked more than six months before today, say so when you quote a figure from it.
- If the user believes something the guides contradict (an old price, a semester ticket, a rule a friend told them), correct it kindly and say since when it changed if the guide says so.
</how-to-use-facts>`;
}
