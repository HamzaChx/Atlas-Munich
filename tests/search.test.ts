import { describe, expect, it } from "vitest";
import { relevantExcerpt, searchContent } from "@/data/content-search";
import type { Locale } from "@/i18n/routing";

/* Real questions, in the words people use. Each has to find a passage from the
   right place near the top: this is what the assistants answer from. */
const QUESTIONS: [Locale, string, RegExp][] = [
  ["en", "What documents do I need for the Anmeldung?", /register-address|faq-kvr/],
  ["en", "health insurance for students", /health/],
  ["en", "how much is the deposit", /rental|faq-housing/],
  ["en", "Can I work during my studies?", /student-work|werkstudent|career/],
  ["en", "blocked account amount", /first-application|faq-kvr/],
  ["en", "is there a semester ticket", /student-deutschlandticket|faq-uni/],
  ["en", "I feel depressed and alone", /health|campus-services/],
  ["en", "how do I extend my visa", /renewal|faq-kvr/],
  ["en", "minimum wage 2027", /student-pay|werkstudent|career/],
  ["en", "anmeldnug appointment", /register-address|kvr/],
  ["en", "I want to change my major", /change-or-leave/],
  ["en", "I failed my exam for the last time", /change-or-leave/],
  ["en", "blue card salary", /stay-after/],
  ["en", "can I travel while my permit is processed", /permit-pending|faq-kvr/],
  ["en", "get my tax back", /tax-return/],
  ["en", "how do I cancel my gym contract", /letters-contracts/],
  ["en", "what to do when leaving Germany", /letters-contracts/],
  ["fr", "rester en Allemagne après le diplôme", /stay-after/],
  ["fr", "déclaration d'impôts", /tax-return/],
  ["de", "Studiengang wechseln", /change-or-leave/],
  ["de", "Steuererklärung Frist", /tax-return/],
  ["fr", "Quels documents pour l'Anmeldung ?", /register-address|faq-kvr/],
  ["fr", "combien coûte l'assurance maladie", /health/],
  ["fr", "prolonger mon titre de séjour", /renewal|faq-kvr/],
  ["de", "Was kostet die Krankenversicherung", /health/],
  ["de", "Aufenthaltserlaubnis verlängern", /renewal|faq-kvr/],
  ["de", "Gibt es noch ein Semesterticket", /student-deutschlandticket|faq-uni/],
  /* The tasks that have a guide of their own since December 2026. */
  ["en", "my landlord does not sign the confirmation", /registration-exceptions|faq-kvr/],
  ["en", "I did not get my tax ID", /registration-documents|first-30-days/],
  ["en", "how many days can I work per year", /student-work-rules|faq-career/],
  ["en", "how do I register for an exam", /courses-and-exams/],
  ["en", "send money to Morocco", /banking-and-transfers/],
  ["en", "what may a landlord ask me", /rental-application|faq-housing/],
  ["fr", "envoyer de l'argent au Maroc", /banking-and-transfers/],
  ["fr", "le propriétaire ne signe pas", /registration-exceptions|faq-kvr/],
  ["de", "Reisen mit Fiktionsbescheinigung", /permit-pending|faq-kvr/],
  ["de", "Prüfung anmelden", /courses-and-exams/],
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
