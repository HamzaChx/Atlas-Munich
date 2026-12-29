// ============================================
// Atlas Munich Chatbot – Grounded hybrid retrieval & content hashes
//
// Replaces static prompt-stuffing with deterministic section-level chunking,
// SHA-256 content integrity hashes, and hybrid (Fuse fuzzy + lexical overlap)
// retrieval across localized guides and FAQs.
//
// Runs purely in-process on Vercel Fluid Compute with zero build-time API key
// dependency, and caches chunk indexes per locale across warm invocations.
// ============================================

import { createHash } from "node:crypto";
import Fuse from "fuse.js";
import { guides } from "@/data/guides";
import { localizeGuides } from "@/data/guides-i18n";
import { faqs } from "@/data/faqs";
import type { Guide, FAQ } from "@/types";

export interface GroundedChunk {
  /** Stable identifier: `<slug>#<sectionId>` */
  docId: string;
  slug: string;
  title: string;
  sectionTitle: string;
  categoryKey: string;
  locale: string;
  text: string;
  summary: string;
  lastUpdated: string;
  /** Short 12-char SHA-256 hash of the chunk prose for traceability. */
  contentHash: string;
  /** Official links curated on the parent guide. */
  officialUrls: Array<{ title: string; url: string }>;
}

export interface RetrievedChunk extends GroundedChunk {
  /** Normalized relevance score in [0, 1]. Higher is better. */
  score: number;
}

export interface RetrievedFaq {
  id: string;
  question: string;
  answer: string;
  categoryKey?: string;
  score: number;
}

export interface RetrievalResult {
  chunks: RetrievedChunk[];
  faqs: RetrievedFaq[];
  topScore: number;
  lowConfidence: boolean;
}

/** Below this score we treat internal grounding as weak and allow official web verification. */
export const LOW_CONFIDENCE_THRESHOLD = 0.34;

function shortHash(input: string): string {
  return createHash("sha256").update(input, "utf8").digest("hex").slice(0, 12);
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\u0600-\u06ff\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(text: string): string[] {
  return normalizeText(text)
    .split(" ")
    .filter((token) => token.length >= 2);
}

/** Flattens a guide into section-level chunks so retrieval returns concrete facts, not just summaries. */
function chunkGuide(guide: Guide, locale: string): GroundedChunk[] {
  const officialUrls = (guide.resources ?? []).slice(0, 5).map((r) => ({
    title: r.title,
    url: r.url,
  }));

  const chunks: GroundedChunk[] = [];

  for (const section of guide.sections) {
    const subParts = (section.subsections ?? [])
      .map((sub) => `### ${sub.title}\n${sub.content}`)
      .join("\n\n");
    const body = [section.content, subParts].filter(Boolean).join("\n\n").trim();
    const trimmed = body.slice(0, 2200);
    const docId = `${guide.slug}#${section.id}`;

    chunks.push({
      docId,
      slug: guide.slug,
      title: guide.title,
      sectionTitle: section.title,
      categoryKey: guide.categoryKey,
      locale,
      text: trimmed,
      summary: guide.summary,
      lastUpdated: guide.lastUpdated,
      contentHash: shortHash(`${docId}:${guide.lastUpdated}:${trimmed}`),
      officialUrls,
    });
  }

  // Also index per-guide FAQs as a single focused chunk when present.
  if (guide.faqs && guide.faqs.length > 0) {
    const faqBody = guide.faqs
      .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
      .join("\n\n")
      .slice(0, 2200);
    const docId = `${guide.slug}#faqs`;
    chunks.push({
      docId,
      slug: guide.slug,
      title: guide.title,
      sectionTitle: "Frequently Asked Questions",
      categoryKey: guide.categoryKey,
      locale,
      text: faqBody,
      summary: guide.summary,
      lastUpdated: guide.lastUpdated,
      contentHash: shortHash(`${docId}:${guide.lastUpdated}:${faqBody}`),
      officialUrls,
    });
  }

  return chunks;
}

interface LocaleIndex {
  chunks: GroundedChunk[];
  fuse: Fuse<GroundedChunk>;
}

const indexCache = new Map<string, Promise<LocaleIndex>>();

async function getLocaleIndex(locale: string): Promise<LocaleIndex> {
  const safeLocale = locale === "fr" || locale === "de" ? locale : "en";
  const cached = indexCache.get(safeLocale);
  if (cached) return cached;

  const promise = (async () => {
    const localized = await localizeGuides(guides, safeLocale);
    const chunks = localized.flatMap((g) => chunkGuide(g, safeLocale));
    const fuse = new Fuse(chunks, {
      includeScore: true,
      ignoreLocation: true,
      threshold: 0.45,
      keys: [
        { name: "title", weight: 2.2 },
        { name: "sectionTitle", weight: 2.0 },
        { name: "summary", weight: 1.3 },
        { name: "text", weight: 1.0 },
      ],
    });
    return { chunks, fuse };
  })();

  indexCache.set(safeLocale, promise);
  return promise;
}

const faqFuse = new Fuse<FAQ>(faqs, {
  includeScore: true,
  ignoreLocation: true,
  threshold: 0.45,
  keys: [
    { name: "question", weight: 2.2 },
    { name: "answer", weight: 1.0 },
    { name: "tags", weight: 0.8 },
  ],
});

/** Computes lexical token overlap between query tokens and a chunk. */
function lexicalOverlapScore(queryTokens: string[], chunk: GroundedChunk): number {
  if (queryTokens.length === 0) return 0;
  const titleHaystack = normalizeText(`${chunk.title} ${chunk.sectionTitle} ${chunk.slug}`);
  const bodyHaystack = normalizeText(`${chunk.summary} ${chunk.text}`);

  let hits = 0;
  let titleHits = 0;
  for (const token of queryTokens) {
    if (titleHaystack.includes(token)) {
      hits += 1;
      titleHits += 1;
    } else if (bodyHaystack.includes(token)) {
      hits += 0.75;
    }
  }

  const recall = Math.min(1, hits / Math.min(queryTokens.length, 6));
  const titleBonus = Math.min(0.25, (titleHits / Math.min(queryTokens.length, 4)) * 0.25);
  return Math.min(1, recall * 0.8 + titleBonus);
}

/**
 * Hybrid retrieval over Atlas Munich guides and FAQs.
 * Searches the active locale first, and automatically cross-searches English
 * when the query is in Darija/another language or hits are sparse.
 */
export async function retrieveGroundedContext(
  query: string,
  locale: string = "en",
  options: { maxChunks?: number; maxFaqs?: number; extraSearchQuery?: string } = {}
): Promise<RetrievalResult> {
  const maxChunks = options.maxChunks ?? 5;
  const maxFaqs = options.maxFaqs ?? 3;

  const combinedQuery = [query.trim(), options.extraSearchQuery?.trim()]
    .filter(Boolean)
    .join(" ")
    .trim();

  if (!combinedQuery) {
    return { chunks: [], faqs: [], topScore: 0, lowConfidence: true };
  }

  const queryTokens = Array.from(new Set(tokenize(combinedQuery)));
  const primaryIndex = await getLocaleIndex(locale);

  // Merge Fuse candidates with lexical scoring across all chunks.
  const scoreMap = new Map<string, { chunk: GroundedChunk; score: number }>();

  const runOnIndex = (idx: LocaleIndex, queryStr: string, boost = 1) => {
    const fuseHits = idx.fuse.search(queryStr, { limit: 14 });
    const fuseScores = new Map<string, number>();
    for (const hit of fuseHits) {
      const sim = Math.max(0, 1 - (hit.score ?? 1));
      fuseScores.set(hit.item.docId, sim);
    }

    for (const chunk of idx.chunks) {
      const fScore = fuseScores.get(chunk.docId) ?? 0;
      const lScore = lexicalOverlapScore(queryTokens, chunk);
      if (fScore === 0 && lScore < 0.2) continue;

      const combined = Math.min(1, (fScore * 0.55 + lScore * 0.65) * boost);
      const prev = scoreMap.get(chunk.docId);
      if (!prev || combined > prev.score) {
        scoreMap.set(chunk.docId, { chunk, score: combined });
      }
    }
  };

  runOnIndex(primaryIndex, combinedQuery, 1);

  // Cross-lingual fallback: if user is on fr/de or writing Darija/English terms,
  // also score English chunks slightly discounted so we never miss facts.
  if (locale !== "en") {
    const enIndex = await getLocaleIndex("en");
    runOnIndex(enIndex, combinedQuery, 0.92);
  }

  const rankedChunks: RetrievedChunk[] = Array.from(scoreMap.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, maxChunks)
    .map(({ chunk, score }) => ({ ...chunk, score: Number(score.toFixed(3)) }));

  const faqHits: RetrievedFaq[] = faqFuse
    .search(combinedQuery, { limit: maxFaqs })
    .map((hit) => ({
      id: hit.item.id,
      question: hit.item.question,
      answer: hit.item.answer,
      categoryKey: hit.item.categoryKey,
      score: Number(Math.max(0, 1 - (hit.score ?? 1)).toFixed(3)),
    }))
    .filter((f) => f.score >= 0.32);

  const topChunkScore = rankedChunks[0]?.score ?? 0;
  const topFaqScore = faqHits[0]?.score ?? 0;
  const topScore = Math.max(topChunkScore, topFaqScore);

  return {
    chunks: rankedChunks,
    faqs: faqHits,
    topScore,
    lowConfidence: topScore < LOW_CONFIDENCE_THRESHOLD,
  };
}

/** Formats retrieved chunks + FAQs into a compact XML block for prompt injection. */
export function formatRetrievedContextForPrompt(result: RetrievalResult): string {
  if (result.chunks.length === 0 && result.faqs.length === 0) {
    return `<retrieved-grounding status="none">
No confident internal guide or FAQ chunks matched this query.
If official web search is available, verify on allowlisted German/Munich portals. Otherwise call showWhatsAppFallback rather than guessing fees, deadlines, or legal requirements.
</retrieved-grounding>`;
  }

  const chunkBlocks = result.chunks.map((c) => {
    const officialBlock =
      c.officialUrls.length > 0
        ? `\nOfficial resources: ${c.officialUrls.map((u) => `${u.title} (${u.url})`).join("; ")}`
        : "";
    return `<chunk docId="${c.docId}" slug="${c.slug}" title="${c.title}" section="${c.sectionTitle}" lastUpdated="${c.lastUpdated}" hash="${c.contentHash}" relevance="${c.score}">
${c.text}${officialBlock}
</chunk>`;
  });

  const faqBlocks = result.faqs.map(
    (f) => `<faq id="${f.id}" relevance="${f.score}">
Q: ${f.question}
A: ${f.answer}
</faq>`
  );

  return `<retrieved-grounding status="${result.lowConfidence ? "low-confidence" : "grounded"}" topScore="${result.topScore}">
Use these verified Atlas Munich passages as your primary source of truth.
When citing a guide, link to /guides/<slug> and mention its lastUpdated date for fees or deadlines that can change.
${chunkBlocks.join("\n\n")}
${faqBlocks.length > 0 ? `\n${faqBlocks.join("\n\n")}` : ""}
</retrieved-grounding>`;
}

/** Computes a deterministic content hash for every guide (useful for CI staleness checks). */
export function computeGuideManifest(): Array<{
  slug: string;
  lastUpdated: string;
  contentHash: string;
}> {
  return guides.map((g) => {
    const serialized = JSON.stringify({
      title: g.title,
      summary: g.summary,
      sections: g.sections,
      faqs: g.faqs,
      resources: g.resources,
    });
    return {
      slug: g.slug,
      lastUpdated: g.lastUpdated,
      contentHash: shortHash(serialized),
    };
  });
}
