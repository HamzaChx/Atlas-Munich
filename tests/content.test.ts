import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { categories } from "@/data/categories";
import { getAllFaqs } from "@/data/faqs";
import { loadFaqOverlay } from "@/data/faqs-i18n";
import { guides } from "@/data/guides";
import { guideAskSlugs } from "@/lib/guide-ask";
import { guideTranslations as french } from "@/data/guides.fr";
import { guideTranslations as german } from "@/data/guides.de";
import en from "../messages/en.json";
import fr from "../messages/fr.json";
import de from "../messages/de.json";

type Tree = { [key: string]: Tree | string | Tree[] | string[] };

/** Every leaf as "a.b.c" → text. */
function flatten(node: unknown, path = ""): Map<string, string> {
  const out = new Map<string, string>();
  if (typeof node === "string") out.set(path, node);
  else if (node && typeof node === "object") {
    for (const [key, value] of Object.entries(node)) {
      for (const [k, v] of flatten(value, path ? `${path}.${key}` : key)) out.set(k, v);
    }
  }
  return out;
}

const messages = { en: flatten(en), fr: flatten(fr), de: flatten(de) };
const overlays = { fr: french, de: german };

const placeholders = (text: string) =>
  [...text.matchAll(/\{(\w+)[,}]|<(\w+)>/g)].map((match) => match[1] ?? match[2]).sort();

describe("interface messages", () => {
  for (const locale of ["fr", "de"] as const) {
    it(`${locale} has exactly the keys English has`, () => {
      const missing = [...messages.en.keys()].filter((key) => !messages[locale].has(key));
      const extra = [...messages[locale].keys()].filter((key) => !messages.en.has(key));
      expect({ missing, extra }).toEqual({ missing: [], extra: [] });
    });

    it(`${locale} keeps the placeholders`, () => {
      const broken = [...messages.en]
        .filter(([key]) => !key.startsWith("legal.") && !key.startsWith("placesData."))
        .filter(
          ([key, text]) =>
            String(new Set(placeholders(text))) &&
            [...new Set(placeholders(text))].join() !==
              [...new Set(placeholders(messages[locale].get(key) ?? ""))].join()
        )
        .map(([key]) => key);
      expect(broken).toEqual([]);
    });
  }

  it("has an Ask Atlas starter for every guide in all three locales", () => {
    expect([...guideAskSlugs].sort()).toEqual(guides.map(({ slug }) => slug).sort());
    for (const locale of [en, fr, de]) {
      expect(Object.keys(locale.guideAsk.prompts).sort()).toEqual([...guideAskSlugs].sort());
      for (const slug of guideAskSlugs) {
        expect(locale.guideAsk.prompts[slug].trim(), slug).not.toBe("");
      }
    }
  });

  it("names every guide and section in the tree, in four words or fewer", () => {
    for (const tree of [en.tree, fr.tree, de.tree] as unknown as Record<string, Tree>[]) {
      for (const guide of guides) {
        const labels = tree[guide.slug] as unknown as Record<string, string>;
        expect(labels?._, guide.slug).toBeTruthy();
        for (const section of guide.sections) {
          const label = labels[section.id];
          expect(label, `${guide.slug} › ${section.id}`).toBeTruthy();
          expect(label.split(/\s+/).length, label).toBeLessThanOrEqual(4);
        }
      }
    }
  });
});

describe("guides", () => {
  const slugs = guides.map((guide) => guide.slug);

  it("have unique slugs and known categories", () => {
    expect(new Set(slugs).size).toBe(slugs.length);
    const keys = categories.map((category) => category.key);
    for (const guide of guides) expect(keys).toContain(guide.categoryKey);
  });

  it("only relate to guides that exist", () => {
    const dangling = guides.flatMap((guide) =>
      (guide.relatedSlugs ?? []).filter((slug) => !slugs.includes(slug) || slug === guide.slug)
    );
    expect(dangling).toEqual([]);
  });

  for (const [locale, overlay] of Object.entries(overlays)) {
    it(`are fully translated into ${locale}, with no orphans`, () => {
      const ids = (items: { id: string }[] | undefined) => (items ?? []).map((i) => i.id).sort();
      expect(Object.keys(overlay).sort()).toEqual([...slugs].sort());
      for (const guide of guides) {
        const translation = overlay[guide.slug];
        expect(ids(translation.sections), guide.slug).toEqual(ids(guide.sections));
        expect(ids(translation.faqs), guide.slug).toEqual(ids(guide.faqs));
        for (const section of guide.sections) {
          const translated = translation.sections?.find((s) => s.id === section.id);
          expect(ids(translated?.subsections), section.id).toEqual(ids(section.subsections));
        }
        expect(ids(translation.updates), guide.slug).toEqual(ids(guide.updates));
        expect(ids(translation.resources), guide.slug).toEqual(ids(guide.resources));
        expect(Boolean(translation.dossier?.action), guide.slug).toBe(
          Boolean(guide.dossier?.action)
        );
        expect(ids(translation.dossier?.facts), guide.slug).toEqual(ids(guide.dossier?.facts));
        expect(ids(translation.dossier?.documents), guide.slug).toEqual(
          ids(guide.dossier?.documents)
        );
      }
    });
  }
});

/* The shape that makes a guide quick to read: every section opens with what to
   do, and nothing a reader could lose money over is missing in one language. */
describe("guide sections", () => {
  const versions = {
    en: guides.map((guide) => ({ slug: guide.slug, sections: guide.sections })),
    fr: Object.entries(french).map(([slug, guide]) => ({ slug, sections: guide.sections })),
    de: Object.entries(german).map(([slug, guide]) => ({ slug, sections: guide.sections })),
  };

  it.each(["en", "fr", "de"] as const)("open with a short answer (%s)", (locale) => {
    for (const { slug, sections } of versions[locale]) {
      for (const section of sections) {
        const words = section.answer.trim().split(/\s+/).length;
        expect(words, `${slug} › ${section.id}`).toBeGreaterThan(4);
        expect(words, `${slug} › ${section.id}`).toBeLessThanOrEqual(45);
      }
    }
  });

  it.each(["fr", "de"] as const)("keep every warning in %s", (locale) => {
    const withWarning = (sections: { id: string; warning?: string }[]) =>
      sections.filter((section) => section.warning).map((section) => section.id);
    for (const guide of guides) {
      const translation = overlays[locale][guide.slug];
      expect(withWarning(translation.sections), guide.slug).toEqual(withWarning(guide.sections));
    }
  });

  it("link only to guides that exist", () => {
    const slugs = new Set(guides.map((guide) => guide.slug));
    for (const texts of [guides, french, german]) {
      for (const text of flatten(texts).values()) {
        for (const [, slug] of text.matchAll(/\]\(\/guides\/([^)#]+)/g)) {
          expect(slugs, text.slice(0, 60)).toContain(slug);
        }
      }
    }
  });

  /* 11,904 in English is 11.904 in German and 11 904 in French. Two languages
     that disagree on an amount mean a correction reached only one of them. */
  it.each(["fr", "de"] as const)("state the same figures in %s", (locale) => {
    const figures = (text: string) =>
      [
        ...new Set(
          text
            .replace(/https?:\/\/[^\s)]+/g, "")
            .replace(/(\d)[.,  \u00a0\u202f](?=\d{3}(?!\d))/g, "$1")
            .replace(/(\d),(?=\d)/g, "$1.")
            .match(/\d+(?:\.\d+)?/g)
        ),
      ]
        .filter((figure) => Number(figure) > 9)
        .sort();
    type Section = { answer: string; content: string; warning?: string };
    const text = ({ answer, content, warning }: Section) => [answer, content, warning].join("\n");
    for (const guide of guides) {
      const translation = overlays[locale][guide.slug];
      for (const section of guide.sections) {
        const translated = translation.sections.find((s) => s.id === section.id)!;
        expect(figures(text(translated)), `${guide.slug} › ${section.id}`).toEqual(
          figures(text(section))
        );
      }
      for (const update of guide.updates ?? []) {
        const translated = translation.updates?.find((u) => u.id === update.id);
        expect(figures(translated?.text ?? ""), update.id).toEqual(figures(update.text));
      }
      for (const fact of guide.dossier?.facts ?? []) {
        const translated = translation.dossier?.facts?.find((f) => f.id === fact.id);
        expect(figures(translated?.value ?? ""), `${guide.slug} › ${fact.id}`).toEqual(
          figures(fact.value)
        );
      }
    }
  });
});

describe("FAQs", () => {
  it("have unique ids and a full translation", async () => {
    const ids = getAllFaqs()
      .map((faq) => faq.id)
      .sort();
    expect(new Set(ids).size).toBe(ids.length);
    for (const locale of ["fr", "de"]) {
      expect(Object.keys((await loadFaqOverlay(locale)) ?? {}).sort()).toEqual(ids);
    }
  });
});

/* PRODUCT.md: no em dashes and no emoji in anything a reader sees. */
describe("house style", () => {
  const banned = /—|\p{Extended_Pictographic}/u;
  const allowed = /[©®™]/gu;
  const offenders = (texts: Map<string, string>) =>
    [...texts].filter(([, text]) => banned.test(text.replace(allowed, ""))).map(([key]) => key);

  it("holds in the interface", () => {
    for (const texts of Object.values(messages)) expect(offenders(texts)).toEqual([]);
  });

  it("holds in guides and FAQs", async () => {
    const content = [
      guides,
      french,
      german,
      getAllFaqs(),
      await loadFaqOverlay("fr"),
      await loadFaqOverlay("de"),
    ];
    for (const texts of content) expect(offenders(flatten(texts))).toEqual([]);
  });

  /* Addresses that used to be all over the site and now answer 404. */
  it("links to nothing we know is gone", () => {
    const dead =
      /muenchen\.de\/rathaus\/|tk\.de\/service\/arztsuche|aok\.de\/pk\/(bay\b|plus)|\/\/(www\.)?ptk-bay\.de/;
    for (const texts of [guides, french, german, getAllFaqs()]) {
      const hits = [...flatten(texts).values()].filter((text) => dead.test(text));
      expect(hits).toEqual([]);
    }
  });
});

describe("static rendering", () => {
  // A loading.tsx here renders before the layout sets the locale. One that calls
  // next-intl turned every page dynamic, and any at all makes unknown addresses
  // answer 200 instead of 404. The pages are prerendered, so none is needed.
  it("keeps the locale root free of a loading boundary", () => {
    expect(existsSync("src/app/[locale]/loading.tsx")).toBe(false);
  });
});
