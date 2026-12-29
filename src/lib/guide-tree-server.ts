import { getMessages, getTranslations } from "next-intl/server";

import { getChildGuides, guides } from "@/data/guides";
import { localizeGuides } from "@/data/guides-i18n";
import { getHub } from "@/data/hubs";
import { freshnessAt, type Freshness } from "@/lib/date";
import { neededPapers } from "@/lib/guide-text";
import { plainExcerpt } from "@/lib/text";
import type { CategoryKey, Guide, GuideDossier, HubKey } from "@/types";

type TreeMessages = Record<string, Record<string, string> | string>;

/** Short tree label for "slug" or "slug.sectionId", if one is authored. */
type ShortLabel = (path: string) => string | undefined;

/**
 * Labels are read straight off the messages object rather than through `t()`,
 * because a section with no short label yet is a normal state that should fall
 * back to its full heading, not log a missing-message error on every build.
 */
async function getShortLabel(): Promise<ShortLabel> {
  const messages = (await getMessages()) as unknown as { tree?: TreeMessages };
  const tree = messages.tree ?? {};

  return (path: string): string | undefined => {
    const [slug, sectionId] = path.split(".");
    const entry = tree[slug];
    if (!entry || typeof entry === "string") return undefined;
    return sectionId ? entry[sectionId] : entry._;
  };
}

export interface ExplorerSection {
  id: string;
  /** Four words at most, from the `tree` message table. */
  label: string;
  /** The section's real heading, for the search to match. */
  title: string;
  excerpt: string;
  href: string;
  children: { id: string; label: string; href: string }[];
}

export interface ExplorerGuide {
  slug: string;
  title: string;
  /** A few words, from the `tree` message table; the title when missing. */
  label: string;
  summary: string;
  href: string;
  readingTime: number;
  lastVerified: string;
  freshness: Freshness;
  /** The first thing its checklist says, usually the deadline. */
  fact?: GuideDossier["facts"][number];
  needed: string[];
  sections: ExplorerSection[];
  /** The task guides under an overview; empty for a guide that stands alone. */
  children: ExplorerGuide[];
}

export interface ExplorerTopic {
  key: CategoryKey;
  title: string;
  description: string;
  guides: ExplorerGuide[];
}

/**
 * A hub's guides grouped into topics (one per category, in the hub's own
 * order), overviews with their tasks inside. Each carries what the tree, the
 * list and the search need: labels, summaries, freshness and a plain-text
 * excerpt per section, cut here so the full prose never reaches the client.
 * Topics with no guides yet are left out rather than shown empty.
 */
export async function getGuideExplorer(locale: string, hubKey: HubKey): Promise<ExplorerTopic[]> {
  const hub = getHub(hubKey);
  const shortLabel = await getShortLabel();
  const tCategories = await getTranslations({ locale, namespace: "categories" });
  const localized = await localizeGuides(
    guides.filter((guide) => hub.categoryKeys.includes(guide.categoryKey)),
    locale
  );

  const bySlug = new Map(localized.map((guide) => [guide.slug, guide]));

  const toGuide = (guide: Guide): ExplorerGuide => ({
    slug: guide.slug,
    title: guide.title,
    label: shortLabel(guide.slug) ?? guide.title,
    summary: guide.summary,
    href: `/guides/${guide.slug}`,
    readingTime: guide.readingTime,
    lastVerified: guide.lastVerified,
    freshness: freshnessAt(guide.lastVerified),
    fact: guide.dossier?.facts[0],
    needed: neededPapers(guide),
    sections: guide.sections.map((section) => ({
      id: section.id,
      label: shortLabel(`${guide.slug}.${section.id}`) ?? section.title,
      title: section.title,
      excerpt: plainExcerpt(section.answer, 220),
      href: `/guides/${guide.slug}#${section.id}`,
      children: (section.subsections ?? []).map((sub) => ({
        id: sub.id,
        label: shortLabel(`${guide.slug}.${sub.id}`) ?? sub.title,
        href: `/guides/${guide.slug}#${sub.id}`,
      })),
    })),
    children: getChildGuides(guide.slug).map((child) => toGuide(bySlug.get(child.slug)!)),
  });

  return hub.categoryKeys
    .map((key) => ({
      key,
      title: tCategories(`${key}.title`),
      description: tCategories(`${key}.description`),
      guides: localized.filter((guide) => guide.categoryKey === key && !guide.parent).map(toGuide),
    }))
    .filter((topic) => topic.guides.length > 0);
}
