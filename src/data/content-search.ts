// ============================================
// Atlas Munich – search over our own words
//
// One index over every guide section, subsection, guide question and general
// FAQ. It backs both the site search (/api/search) and the assistants'
// searchGuidesAndFaqs tool, so a question gets the same answer either way.
//
// Each passage is indexed in all three languages and a question is ranked
// against each, because readers mix them: someone on the English site types
// "caution appartement", someone on the French one "Kaution". What comes back
// is always in the language the reader is using.
//
// Server only. The index holds the full text of every guide.
// ============================================

import "server-only";

import { locales, type Locale } from "@/i18n/routing";
import { buildIndex, rank, type SearchDocument, type SearchIndex } from "@/lib/search/rank";
import { tokenize } from "@/lib/search/text";
import { sectionBody } from "@/lib/guide-text";
import type { CategoryKey, FAQ, Guide } from "@/types";
import { faqs } from "./faqs";
import { localizeFaqs } from "./faqs-i18n";
import { getChildGuides, guides } from "./guides";
import { localizeGuides } from "./guides-i18n";

export interface Passage {
  id: string;
  kind: "guide" | "faq";
  /** Set for passages that belong to a guide. */
  slug?: string;
  guideTitle?: string;
  heading: string;
  body: string;
  /** Path on this site, without the locale prefix. */
  href: string;
  categoryKey?: CategoryKey;
  /** When the guide's facts were last checked. */
  lastVerified?: string;
  /** Only names the guides that hold the answer, so those come first. */
  overview?: boolean;
}

export interface SearchHit extends Passage {
  score: number;
  coverage: number;
}

/** Below this share of the question, a passage is a coincidence, not a match. */
export const MIN_COVERAGE = 0.42;

function passagesOfGuide(guide: Guide, tasks: Guide[]): Passage[] {
  const base = {
    kind: "guide" as const,
    slug: guide.slug,
    guideTitle: guide.title,
    categoryKey: guide.categoryKey,
    lastVerified: guide.lastVerified,
  };
  const path = `/guides/${guide.slug}`;
  const passages: Passage[] = [];

  const updates = guide.updates?.map((update) => `- ${update.text}`) ?? [];
  const facts = guide.dossier?.facts.map((fact) => `- ${fact.value}`) ?? [];
  const documents =
    guide.dossier?.documents.map(
      (document) => `- ${document.label}${document.note ? `: ${document.note}` : ""}`
    ) ?? [];
  passages.push({
    ...base,
    id: guide.slug,
    heading: guide.title,
    body: [
      guide.summary,
      ...tasks.map((task) => `- [${task.title}](/guides/${task.slug})`),
      ...updates,
      ...facts,
      ...documents,
    ].join("\n"),
    href: path,
    ...(tasks.length > 0 && { overview: true }),
  });

  for (const section of guide.sections) {
    passages.push({
      ...base,
      id: `${guide.slug}#${section.id}`,
      heading: section.title,
      body: sectionBody(section),
      href: `${path}#${section.id}`,
    });
    for (const sub of section.subsections ?? []) {
      passages.push({
        ...base,
        id: `${guide.slug}#${sub.id}`,
        heading: sub.title,
        body: sub.content,
        href: `${path}#${sub.id}`,
      });
    }
  }

  for (const faq of guide.faqs ?? []) {
    passages.push({
      ...base,
      id: `${guide.slug}#${faq.id}`,
      heading: faq.question,
      body: faq.answer,
      href: path,
    });
  }
  return passages;
}

function passageOfFaq(faq: FAQ): Passage {
  return {
    id: faq.id,
    kind: "faq",
    heading: faq.question,
    body: faq.answer,
    href: `/faq#${faq.id}`,
    categoryKey: faq.categoryKey,
  };
}

function toDocument(passage: Passage): SearchDocument {
  return {
    id: passage.id,
    fields: [
      { text: passage.heading, weight: 3 },
      { text: passage.guideTitle ?? "", weight: 1 },
      { text: passage.body, weight: 1 },
    ],
  };
}

interface Corpus {
  passages: Map<string, Passage>;
  index: SearchIndex;
}

async function buildCorpus(locale: Locale): Promise<Corpus> {
  const [localGuides, localFaqs] = await Promise.all([
    localizeGuides(guides, locale),
    localizeFaqs(faqs, locale),
  ]);
  /* An overview has no text of its own, so its passage names its task guides. */
  const tasksOf = (guide: Guide) => {
    const slugs = getChildGuides(guide.slug).map((child) => child.slug);
    return localGuides.filter(({ slug }) => slugs.includes(slug));
  };
  const passages = [
    ...localGuides.flatMap((guide) => passagesOfGuide(guide, tasksOf(guide))),
    ...localFaqs.map(passageOfFaq),
  ];
  return {
    passages: new Map(passages.map((passage) => [passage.id, passage])),
    index: buildIndex(passages.map(toDocument)),
  };
}

/* The content only changes with a deploy, so each server instance builds the
   three indexes once, on the first search. */
let corpora: Promise<Record<Locale, Corpus>> | undefined;

function getCorpora(): Promise<Record<Locale, Corpus>> {
  corpora ??= Promise.all(
    locales.map(async (locale) => [locale, await buildCorpus(locale)] as const)
  ).then((entries) => Object.fromEntries(entries) as Record<Locale, Corpus>);
  return corpora;
}

export async function getGuideOverviewPassage(
  slug: string,
  locale: Locale
): Promise<Passage | undefined> {
  const passage = (await getCorpora())[locale].passages.get(slug);
  return passage?.kind === "guide" && passage.slug === slug ? passage : undefined;
}

export async function searchContent(
  query: string,
  locale: Locale,
  {
    limit = 6,
    minCoverage = MIN_COVERAGE,
    typing = false,
  }: {
    limit?: number;
    minCoverage?: number;
    /** The query comes from a search box and its last word may be unfinished. */
    typing?: boolean;
  } = {}
): Promise<SearchHit[]> {
  const all = await getCorpora();
  const best = new Map<string, { score: number; coverage: number }>();

  for (const language of locales) {
    for (const { id, score: raw, coverage } of rank(all[language].index, query, { typing })) {
      const score = all[locale].passages.get(id)?.overview ? raw / 2 : raw;
      const known = best.get(id);
      if (!known || score * coverage > known.score * known.coverage) {
        best.set(id, { score, coverage });
      }
    }
  }

  return [...best]
    .filter(([, { coverage }]) => coverage >= minCoverage)
    .sort(([, a], [, b]) => b.score * b.coverage - a.score * a.coverage)
    .slice(0, limit)
    .map(([id, match]) => ({ ...all[locale].passages.get(id)!, ...match }));
}

/**
 * The part of a passage worth reading for this question: whole paragraphs,
 * the most relevant ones first in priority but kept in their original order,
 * up to a budget. Never cuts a sentence in half, which matters when the
 * sentence is "do not pay before …".
 */
export function relevantExcerpt(body: string, query: string, maxChars = 1400): string {
  if (body.length <= maxChars) return body;
  const wanted = new Set(tokenize(query));
  const paragraphs = body.split(/\n{2,}/).map((text, position) => ({
    text,
    position,
    hits: tokenize(text).filter((token) => wanted.has(token)).length,
  }));

  const chosen: typeof paragraphs = [];
  let used = 0;
  for (const paragraph of [...paragraphs].sort(
    (a, b) => b.hits - a.hits || a.position - b.position
  )) {
    if (chosen.length > 0 && used + paragraph.text.length > maxChars) continue;
    chosen.push(paragraph);
    used += paragraph.text.length;
  }
  return chosen
    .sort((a, b) => a.position - b.position)
    .map((paragraph) => paragraph.text)
    .join("\n\n");
}
