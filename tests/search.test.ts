import { describe, expect, it } from "vitest";
import { relevantExcerpt, searchContent } from "@/data/content-search";
import type { Locale } from "@/i18n/routing";

/* Real questions, in the words people use. Each has to find a passage from the
   right place near the top: this is what the assistants answer from. */
const QUESTIONS: [Locale, string, RegExp][] = [
  ["en", "What documents do I need for the Anmeldung?", /anmeldung|faq-kvr/],
  ["en", "health insurance for students", /health/],
  ["en", "how much is the deposit", /apartment|faq-rent/],
  ["en", "Can I work during my studies?", /werkstudent|career|residence/],
  ["en", "blocked account amount", /residence|faq/],
  ["en", "is there a semester ticket", /student-life|faq-uni|apps/],
  ["en", "I feel depressed and alone", /health|student-life/],
  ["en", "how do I extend my visa", /residence|faq-kvr/],
  ["en", "minimum wage 2027", /werkstudent|career/],
  ["en", "anmeldnug appointment", /anmeldung|kvr/],
  ["en", "I want to change my major", /change-or-leave/],
  ["en", "I failed my exam for the last time", /change-or-leave/],
  ["en", "blue card salary", /stay-after/],
  ["en", "can I travel while my permit is processed", /residence|faq-kvr/],
  ["en", "get my tax back", /tax-return/],
  ["en", "how do I cancel my gym contract", /letters-contracts/],
  ["en", "what to do when leaving Germany", /letters-contracts/],
  ["fr", "rester en Allemagne après le diplôme", /stay-after/],
  ["fr", "déclaration d'impôts", /tax-return/],
  ["de", "Studiengang wechseln", /change-or-leave/],
  ["de", "Steuererklärung Frist", /tax-return/],
  ["fr", "Quels documents pour l'Anmeldung ?", /anmeldung|faq-kvr/],
  ["fr", "combien coûte l'assurance maladie", /health/],
  ["fr", "prolonger mon titre de séjour", /residence|faq-kvr/],
  ["de", "Was kostet die Krankenversicherung", /health/],
  ["de", "Aufenthaltserlaubnis verlängern", /residence|faq-kvr/],
  ["de", "Gibt es noch ein Semesterticket", /student-life|faq-uni|apps/],
];

describe("searchContent", () => {
  it.each(QUESTIONS)("%s: %s", async (locale, question, expected) => {
    const hits = await searchContent(question, locale, { limit: 3 });
    expect(hits.map((hit) => `${hit.id} ${hit.slug ?? ""}`).join("\n")).toMatch(expected);
  });

  /* Saying nothing is a feature: an empty result is what makes an assistant
     admit it does not know instead of improvising. */
  it.each([
    "best pizza recipe",
    "who won the football match yesterday",
    "weather tomorrow",
    "write me a python script",
    "hello",
  ])("finds nothing for: %s", async (question) => {
    expect(await searchContent(question, "en")).toEqual([]);
  });

  it("answers in the reader's language, whichever language they typed", async () => {
    const [hit] = await searchContent("Krankenversicherung Kosten", "fr", { limit: 1 });
    expect(hit.body).toMatch(/assurance/i);
  });

  it("points at a place that exists on the site", async () => {
    const hits = await searchContent("Anmeldung", "en");
    for (const hit of hits) expect(hit.href).toMatch(/^\/(guides\/[a-z-]+|faq)/);
  });
});

describe("relevantExcerpt", () => {
  it("keeps short text whole and cuts long text around the match", () => {
    expect(relevantExcerpt("Short.", "anything")).toBe("Short.");
    const filler = "Nothing to see in this paragraph.\n\n".repeat(80);
    const excerpt = relevantExcerpt(`${filler}The deposit is three months' rent.`, "deposit", 400);
    expect(excerpt.length).toBeLessThanOrEqual(440);
    expect(excerpt).toContain("deposit");
  });
});
