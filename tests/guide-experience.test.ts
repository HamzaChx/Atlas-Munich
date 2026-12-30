import { jsx } from "react/jsx-runtime";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it, vi } from "vitest";
import { GuideExperience } from "@/components/guides/detail/GuideExperience";
import { plans } from "@/components/guides/detail/plans";
import { getChildGuides, getGuideBySlug, guides } from "@/data/guides";
import { localizeGuides } from "@/data/guides-i18n";
import en from "../messages/en.json";
import de from "../messages/de.json";
import fr from "../messages/fr.json";

// Test the intended destinations without depending on the Next router.
vi.mock("@/i18n/navigation", () => ({ Link: "a" }));

describe("guide journeys", () => {
  it("places each checklist, action, update and tool in a real section", () => {
    const tasks = guides.filter((guide) => guide.sections.length);
    expect(Object.keys(plans).sort()).toEqual(tasks.map((guide) => guide.slug).sort());
    for (const guide of tasks) {
      const plan = plans[guide.slug];
      const ids = guide.sections.map((s) => s.id);
      if (guide.ordered) expect(plan.mode).toBe("route");
      expect(Boolean(plan.papers), guide.slug).toBe(Boolean(guide.dossier?.documents.length));
      expect(Boolean(plan.action), guide.slug).toBe(Boolean(guide.dossier?.action));
      if (plan.next) expect(getGuideBySlug(plan.next)).toBeDefined();
      for (const id of [
        plan.papers,
        plan.action,
        plan.priority,
        plan.example,
        ...Object.values(plan.changes ?? {}),
      ]) {
        if (id) expect(ids, guide.slug).toContain(id);
      }
      for (const [section, tools] of Object.entries(plan.tools ?? {})) {
        expect(ids, guide.slug).toContain(section);
        for (const tool of tools)
          expect(
            guide.resources?.map((r) => r.id),
            guide.slug
          ).toContain(tool);
      }
      expect(Object.keys(plan.changes ?? {}).sort()).toEqual(
        (guide.updates ?? []).map((u) => u.id).sort()
      );
    }
  });

  for (const [locale, messages] of Object.entries({ en, de, fr })) {
    it(`renders every task and section, including no-JS links and documents in ${locale}`, async () => {
      const localized = await localizeGuides(guides, locale);
      for (const guide of localized) {
        const tasks = localized.filter((task) => task.parent === guide.slug);
        const html = renderToStaticMarkup(
          jsx(NextIntlClientProvider, {
            locale,
            messages,
            timeZone: "Europe/Berlin",
            onError: (error: Error) => {
              throw error;
            },
            children: jsx(GuideExperience, { guide, tasks }),
          })
        );
        if (tasks.length) {
          const paths = [...html.matchAll(/href="\/guides\/([^"]+)"/g)].map((match) => match[1]);
          const targets = paths.map((path) => path.split("#")[0]);
          expect(new Set(targets)).toEqual(
            new Set(getChildGuides(guide.slug).map((task) => task.slug))
          );
          if (guide.slug === "anmeldung-city-registration") expect(paths).toHaveLength(5);
          for (const path of paths) {
            const [slug, anchor] = path.split("#");
            if (anchor)
              expect(
                tasks.find((task) => task.slug === slug)?.sections.some((s) => s.id === anchor),
                path
              ).toBe(true);
          }
          continue;
        }
        for (const { id, subsections } of guide.sections) {
          expect(html).toContain(`href="#${id}"`);
          expect(html).toContain(`id="${id}"`);
          for (const sub of subsections ?? []) expect(html).toContain(`id="${sub.id}"`);
        }
        const cells = html.match(/<td\b/g) ?? [];
        expect(
          html.match(/class="guide-column" aria-hidden="true"/g) ?? [],
          guide.slug
        ).toHaveLength(cells.length);
        if (guide.dossier?.action)
          expect(html).toContain(guide.dossier.action.url.replaceAll("&", "&amp;"));
        expect(html.match(/type="checkbox"/g) ?? []).toHaveLength(
          guide.dossier?.documents.length ?? 0
        );
        if (plans[guide.slug].example) expect(html).toContain(messages.guidePage.journey.copy);
      }
    });
  }
});
