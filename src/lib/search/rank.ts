// ============================================
// Atlas Munich – ranking
//
// BM25 over a few hundred short passages, plus one thing BM25 does not give
// you: how much of the question a passage actually covers. The assistant needs
// that second number more than the first, because the best of five bad matches
// is still a bad match and must not be presented as an answer.
// ============================================

import { isOneTypoApart, synonymsOf, tokenize } from "./text";

export interface SearchField {
  text: string;
  /** How much a word counts when it appears here rather than in the body. */
  weight: number;
}

export interface SearchDocument {
  id: string;
  fields: SearchField[];
}

interface IndexedDocument {
  id: string;
  /** Weighted term frequency. */
  terms: Map<string, number>;
  length: number;
}

export interface SearchIndex {
  documents: IndexedDocument[];
  documentFrequency: Map<string, number>;
  averageLength: number;
}

export interface RankedDocument {
  id: string;
  score: number;
  /** 0 to 1: the share of the question's meaningful words this passage has,
      rare words counting for more. */
  coverage: number;
}

const K1 = 1.2;
const B = 0.6;

export function buildIndex(documents: SearchDocument[]): SearchIndex {
  const documentFrequency = new Map<string, number>();
  let totalLength = 0;

  const indexed = documents.map(({ id, fields }) => {
    const terms = new Map<string, number>();
    let length = 0;
    for (const { text, weight } of fields) {
      const tokens = tokenize(text);
      length += tokens.length;
      for (const token of tokens) terms.set(token, (terms.get(token) ?? 0) + weight);
    }
    for (const term of terms.keys()) {
      documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
    }
    totalLength += length;
    return { id, terms, length };
  });

  return {
    documents: indexed,
    documentFrequency,
    averageLength: totalLength / Math.max(1, indexed.length),
  };
}

/**
 * Which indexed words a typed word may stand for, and how surely. `unfinished`
 * marks a word someone is still typing, where any beginning is worth matching;
 * in a finished question "car" must not match "career".
 */
function expand(
  token: string,
  vocabulary: Iterable<string>,
  unfinished: boolean
): Map<string, number> {
  const shortestPrefix = unfinished ? 2 : 5;
  const matches = new Map<string, number>();
  const synonyms = synonymsOf(token);
  let typo: string[] = [];

  for (const term of vocabulary) {
    let weight = 0;
    if (term === token) weight = 1;
    else if (synonyms.has(term)) weight = 0.7;
    else if (token.length >= shortestPrefix && term.startsWith(token)) weight = 0.75;
    else if (term.length >= 5 && token.startsWith(term)) weight = 0.6;
    // German compounds: "versicherung" inside "krankenversicherung".
    else if (token.length >= 6 && term.includes(token)) weight = 0.5;
    else if (term.length >= 6 && token.includes(term)) weight = 0.45;
    else if (token.length >= 6 && isOneTypoApart(token, term)) typo.push(term);
    if (weight > 0) matches.set(term, weight);
  }

  // A typo is only a guess, so it never competes with a real match.
  if (matches.size > 0) typo = [];
  for (const term of typo) matches.set(term, 0.6);
  return matches;
}

export function rank(
  index: SearchIndex,
  query: string,
  { typing = false }: { typing?: boolean } = {}
): RankedDocument[] {
  const tokens = [...new Set(tokenize(query))];
  const lastWord = typing && !/\s$/.test(query) ? tokens.at(-1) : undefined;
  if (tokens.length === 0) return [];

  const total = index.documents.length;
  const idf = (frequency: number) => Math.log(1 + (total - frequency + 0.5) / (frequency + 0.5));

  const queryTerms = tokens.map((token) => {
    const expansions = expand(token, index.documentFrequency.keys(), token === lastWord);
    // A word nobody wrote about is the most telling sign that a question is
    // outside our content, so it keeps the full weight of a rare word.
    const exact = index.documentFrequency.get(token);
    const frequency =
      exact ??
      Math.min(...[...expansions.keys()].map((term) => index.documentFrequency.get(term)!), total);
    return { expansions, importance: idf(expansions.size === 0 ? 0 : frequency) };
  });
  const totalImportance = queryTerms.reduce((sum, term) => sum + term.importance, 0);

  const ranked: RankedDocument[] = [];
  for (const document of index.documents) {
    let score = 0;
    let covered = 0;
    const norm = K1 * (1 - B + (B * document.length) / index.averageLength);

    for (const { expansions, importance } of queryTerms) {
      let best = 0;
      let bestWeight = 0;
      for (const [term, weight] of expansions) {
        const frequency = document.terms.get(term);
        if (!frequency) continue;
        const value =
          weight *
          idf(index.documentFrequency.get(term)!) *
          ((frequency * (K1 + 1)) / (frequency + norm));
        if (value > best) best = value;
        if (weight > bestWeight) bestWeight = weight;
      }
      score += best;
      covered += importance * bestWeight;
    }

    if (score > 0) {
      ranked.push({ id: document.id, score, coverage: covered / totalImportance });
    }
  }

  return ranked.sort((a, b) => b.score * b.coverage - a.score * a.coverage);
}
