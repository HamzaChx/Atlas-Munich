import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { arrivalStops } from "@/data/arrival-stops";
import { buildings } from "@/components/guides/neighborhood/catalog";
import { categories } from "@/data/categories";
import { getAllFaqs } from "@/data/faqs";
import { loadFaqOverlay } from "@/data/faqs-i18n";
import { FACTS, formatFigure } from "@/data/facts";
import { getChildGuides, getMovedSections, guides, isOverview } from "@/data/guides";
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

  it("keeps every arrival stop linked to a room object and its preparation documents", () => {
    for (const stop of arrivalStops) {
      const guide = guides.find((entry) => entry.slug === stop.slug && !entry.parent);
      expect(guide, stop.id).toBeDefined();
      const source = stop.task
        ? getChildGuides(stop.slug).find((child) => child.slug === stop.task)
        : guide;
      const documents = source?.dossier?.documents.map(({ id }) => id);
      expect(documents, stop.id).toEqual(expect.arrayContaining(stop.documents));
    }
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

/* An overview is a list of task guides. Its address and its old sections were
   shared for a year, so both have to keep leading somewhere. */
describe("overviews", () => {
  const overviews = guides.filter(isOverview);

  it("are one level deep, with no text of their own", () => {
    for (const guide of guides.filter((g) => g.parent)) {
      const parent = guides.find((g) => g.slug === guide.parent);
      expect(parent, guide.slug).toBeTruthy();
      expect(parent!.parent, guide.slug).toBeUndefined();
      expect(parent!.categoryKey, guide.slug).toBe(guide.categoryKey);
    }
    for (const overview of overviews) expect(overview.sections, overview.slug).toEqual([]);
    for (const guide of guides) {
      if (!isOverview(guide)) expect(guide.sections.length, guide.slug).toBeGreaterThan(0);
    }
  });

  it("have task guides whose section ids never collide", () => {
    for (const { slug } of overviews) {
      const ids = getChildGuides(slug).flatMap((guide) =>
        guide.sections.flatMap((s) => [s.id, ...(s.subsections ?? []).map((sub) => sub.id)])
      );
      expect(new Set(ids).size, slug).toBe(ids.length);
    }
  });

  it("forward every section and question they used to have", () => {
    const former: Record<string, string> = {
      "find-apartment-munich":
        "the-munich-market where-to-search wg-vs-private your-application viewing-and-deciding your-rental-contract problems-and-help",
      "anmeldung-city-registration":
        "when-to-register the-appointment online-option what-you-need landlord-refuses what-is-anmeldung after-registration",
      "residence-permit-students":
        "do-you-need-one documents-needed proof-of-funds application-process working-as-student travel-while-waiting renewing-permit permit-types faq-permit-1 faq-permit-4",
      "student-life-munich":
        "enrollment-and-id tuition semester-ticket libraries-and-study student-services academic-culture faq-student-2 faq-student-3",
      "find-werkstudent-job":
        "what-is-werkstudent where-to-find-jobs german-application work-hours-rules taxes-and-insurance your-rights faq-werk-1 faq-werk-2",
      "essential-apps-munich":
        "transport-apps banking-apps mobile-contracts food-apps admin-and-study",
    };
    expect(overviews.map((guide) => guide.slug).sort()).toEqual(Object.keys(former).sort());
    for (const [slug, ids] of Object.entries(former)) {
      const moved = getMovedSections(slug);
      for (const id of ids.split(" ")) {
        const target = guides.find((guide) => guide.slug === moved[id]);
        const there = [
          ...(target?.sections ?? []).flatMap((s) => [s, ...(s.subsections ?? [])]),
          ...(target?.faqs ?? []),
        ].map((part) => part.id);
        expect(there, `${slug}#${id}`).toContain(id);
      }
    }
  });
});

describe("figures", () => {
  it("say where they come from and when to check them again", () => {
    for (const [key, fact] of Object.entries(FACTS)) {
      expect(fact.source, key).toMatch(/^https:\/\//);
      expect(fact.checked < fact.until, key).toBe(true);
    }
  });

  it("are written the way each language writes them", () => {
    expect(formatFigure(11904, "en")).toBe("11,904");
    expect(formatFigure(11904, "fr")).toBe("11\u00a0904");
    expect(formatFigure(46.8, "de")).toBe("46,80");
  });

  /* Typed out by hand, an amount goes stale in the file nobody thought of. */
  it.each(["guides", "faqs"])("are quoted from facts.ts in %s", (name) => {
    const amounts = [FACTS.averageRent, FACTS.residenceRent, FACTS.blockedAccount].concat(
      FACTS.studentTicket,
      FACTS.deutschlandticket,
      FACTS.minimumWage,
      FACTS.taxAllowance,
      FACTS.broadcastingFee
    );
    for (const locale of ["en", "de", "fr"] as const) {
      const file = `src/data/${name}${locale === "en" ? "" : `.${locale}`}.ts`;
      const source = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
      for (const { value, what } of amounts) {
        expect(source.includes(formatFigure(value, locale)), `${file}: ${what}`).toBe(false);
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

describe("neighborhood map", () => {
  it("places every readable guide in a building station with scene geometry and labels", () => {
    const readable = guides.filter((guide) => !isOverview(guide)).map((guide) => guide.slug);
    const mapped = buildings.flatMap((building) =>
      building.stations.flatMap((station) => station.guides)
    );
    expect([...mapped].sort()).toEqual([...readable].sort());
    expect(new Set(mapped).size).toBe(mapped.length);

    const sceneSource = readFileSync("src/components/guides/neighborhood/scene.js", "utf8");
    const sceneIds = [...sceneSource.matchAll(/guideObject\(\s*targets,\s*"([^"]+)"/g)].map(
      (match) => match[1]
    );
    const catalogIds = buildings.flatMap((building) =>
      building.stations.map((station) => station.id)
    );
    expect([...sceneIds].sort()).toEqual([...catalogIds].sort());

    for (const locale of [en, fr, de]) {
      const objects = locale.neighborhood.objects as Record<
        string,
        { label: string; name: string }
      >;
      const groups = locale.neighborhood.groups as Record<string, string>;
      for (const building of buildings) {
        for (const station of building.stations) {
          expect(objects[station.id]?.label.trim(), station.id).toBeTruthy();
          expect(objects[station.id]?.name.trim(), station.id).toBeTruthy();
          if (station.guides.length > 1) {
            expect(groups[station.id]?.trim(), station.id).toBeTruthy();
          }
        }
      }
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
