// ============================================
// Atlas Munich Chatbot – Grounding for one turn
//
// Finds the passages of our own guides and FAQs that answer a question and
// formats them for the prompt. The ranking is the site search's
// (src/data/content-search.ts), so a question gets the same answer in the
// search box and in the chat, in all three languages.
//
// Each guide passage carries a SHA-256 content hash and the date its facts
// were last checked, so a trace shows exactly which text an answer rested on.
// ============================================

import { createHash } from "node:crypto";
import {
  getGuideOverviewPassage,
  relevantExcerpt,
  searchContent,
  type SearchHit,
} from "@/data/content-search";
import { getGuideBySlug } from "@/data/guides";
import { localizeGuide } from "@/data/guides-i18n";
import type { Locale } from "@/i18n/routing";
import type { GuideSlipContext } from "@/lib/guide-ask";

export interface RetrievedChunk {
  /** `<slug>` for a guide's summary, `<slug>#<sectionId>` for a section. */
  docId: string;
  slug: string;
  title: string;
  sectionTitle: string;
  text: string;
  /** When the guide's facts were last checked against the official source. */
  lastVerified: string;
  /** Short 12-char SHA-256 hash of the passage for traceability. */
  contentHash: string;
  /** Official links curated on the parent guide. */
  officialUrls: Array<{ title: string; url: string }>;
  /** How much of the question the passage covers, in [0, 1]. */
  score: number;
}

export interface RetrievedFaq {
  id: string;
  question: string;
  answer: string;
  href: string;
  score: number;
}

export interface RetrievalResult {
  chunks: RetrievedChunk[];
  faqs: RetrievedFaq[];
  topScore: number;
  /** We have not written about this, so official web search may step in. */
  lowConfidence: boolean;
}

function shortHash(input: string): string {
  return createHash("sha256").update(input, "utf8").digest("hex").slice(0, 12);
}

function toChunk(hit: SearchHit & { slug: string }, query: string): RetrievedChunk {
  const guide = getGuideBySlug(hit.slug);
  return {
    docId: hit.id,
    slug: hit.slug,
    title: hit.guideTitle ?? hit.heading,
    sectionTitle: hit.heading,
    text: relevantExcerpt(hit.body, query),
    lastVerified: hit.lastVerified ?? "",
    contentHash: shortHash(`${hit.id}:${hit.lastVerified}:${hit.body}`),
    officialUrls: (guide?.resources ?? []).slice(0, 5).map(({ title, url }) => ({ title, url })),
    score: Number(hit.coverage.toFixed(3)),
  };
}

/**
 * `extraSearchQuery` is the classifier's English and German wording of the
 * question. It is searched on its own, not appended: a passage is judged by
 * how much of the question it covers, and a longer question would hide the
 * passages that answer the original one.
 */
export async function retrieveGroundedContext(
  query: string,
  locale: Locale,
  options: { maxChunks?: number; maxFaqs?: number; extraSearchQuery?: string } = {}
): Promise<RetrievalResult> {
  const { maxChunks = 5, maxFaqs = 3, extraSearchQuery } = options;
  const queries = [
    ...new Set([query, extraSearchQuery].map((text) => text?.trim()).filter(Boolean)),
  ] as string[];

  const best = new Map<string, { hit: SearchHit; query: string }>();
  for (const wording of queries) {
    for (const hit of await searchContent(wording, locale, { limit: maxChunks + maxFaqs })) {
      const known = best.get(hit.id);
      if (!known || hit.coverage > known.hit.coverage) best.set(hit.id, { hit, query: wording });
    }
  }

  const ranked = [...best.values()].sort(
    (a, b) => b.hit.score * b.hit.coverage - a.hit.score * a.hit.coverage
  );
  const chunks: RetrievedChunk[] = [];
  const faqs: RetrievedFaq[] = [];
  for (const { hit, query: wording } of ranked) {
    const { slug } = hit;
    if (slug) {
      if (chunks.length < maxChunks) chunks.push(toChunk({ ...hit, slug }, wording));
    } else if (faqs.length < maxFaqs) {
      faqs.push({
        id: hit.id,
        question: hit.heading,
        answer: hit.body,
        href: hit.href,
        score: Number(hit.coverage.toFixed(3)),
      });
    }
  }

  return {
    chunks,
    faqs,
    topScore: Math.max(0, ...[...chunks, ...faqs].map(({ score }) => score)),
    // searchContent already drops passages that only share a word by accident.
    lowConfidence: chunks.length + faqs.length === 0,
  };
}

/** Trusted guide context can help with short follow-ups without asserting a retrieval match. */
export async function formatOpenGuideContext(
  path: string,
  query: string,
  locale: Locale
): Promise<string> {
  const slug = /^\/(?:en\/|fr\/|de\/)?guides\/([a-z0-9-]+)$/.exec(path)?.[1];
  if (!slug) return "";
  const guide = getGuideBySlug(slug);
  if (!guide) return "";
  const passage = await getGuideOverviewPassage(slug, locale);
  if (!passage) return "";
  return `<open-guide-reference>
The reader opened ${passage.href}. Only use these details if they answer the question.
Checked: ${guide.lastVerified}
Official source: ${guide.primarySource.url}
${relevantExcerpt(passage.body, query)}
</open-guide-reference>`;
}

export async function formatGuideSlipContext(
  slip: GuideSlipContext,
  locale: Locale
): Promise<string> {
  const guide = getGuideBySlug(slip.slug);
  if (!guide) return "";
  const localized = await localizeGuide(guide, locale);
  const statuses = new Map(slip.documents.map(({ id, checked }) => [id, checked]));
  const shared = (localized.dossier?.documents ?? []).flatMap(({ id, label, optional }) => {
    const checked = statuses.get(id);
    if (checked === undefined) return [];
    return [
      `- ${label}${optional ? " (optional where applicable)" : ""}: ${checked ? "marked on the checklist" : "unmarked on the checklist"}`,
    ];
  });
  return `<guide-checklist-slip>
The student is writing from the guide “${localized.title}”. Read their question in that context.
Return a short written reply with practical next steps in plain Markdown. Omit widgets, cards, and handoffs for this reply.
Use Markdown links for citations. If an official detail cannot be verified, say so in the reply.
Keep checklist statuses and personal details out of any search queries.
These statuses are self-reported. An unmarked item might already be ready, and omitted items have unknown status.
Use documented conditions, keep optional items optional, and do not certify readiness or eligibility.
The student's shared checklist statuses:
${shared.length ? shared.join("\n") : "No checklist statuses shared."}
</guide-checklist-slip>`;
}

/** Formats retrieved passages into a compact XML block for prompt injection. */
export function formatRetrievedContextForPrompt(result: RetrievalResult): string {
  if (result.lowConfidence) {
    return `<retrieved-grounding status="none">
Nothing in our guides or FAQs matched this question.
If webSearch is available, verify on the official German and Munich portals. Otherwise call showWhatsAppFallback rather than guessing fees, deadlines, or legal requirements.
</retrieved-grounding>`;
  }

  const passages = [
    ...result.chunks.map((chunk) => {
      const official = chunk.officialUrls.map(({ title, url }) => `[${title}](${url})`).join("; ");
      return `<chunk slug="${chunk.slug}" title="${chunk.title}" section="${chunk.sectionTitle}" checked="${chunk.lastVerified}">
${chunk.text}${official ? `\nOfficial links: ${official}` : ""}
</chunk>`;
    }),
    ...result.faqs.map(
      (faq) => `<faq href="${faq.href}">
Q: ${faq.question}
A: ${faq.answer}
</faq>`
    ),
  ];

  return `<retrieved-grounding status="grounded">
These passages from our own guides and FAQs matched the question. "checked" is the date the guide's facts were last compared with the official source.

${passages.join("\n\n")}
</retrieved-grounding>`;
}
