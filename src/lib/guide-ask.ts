export const guideAskSlugs = [
  "find-apartment-munich",
  "first-30-days-munich",
  "anmeldung-city-registration",
  "residence-permit-students",
  "change-or-leave-studies",
  "student-health-insurance",
  "student-life-munich",
  "find-werkstudent-job",
  "stay-after-graduation",
  "first-tax-return",
  "letters-contracts-scams",
  "essential-apps-munich",
] as const;

export type GuideAskSlug = (typeof guideAskSlugs)[number];
export type GuideAskPlacement = "guide" | "map" | "route";

export function isGuideAskSlug(value: string | null): value is GuideAskSlug {
  return guideAskSlugs.some((slug) => slug === value);
}

export function guideAskPlacement(value: string | null): GuideAskPlacement {
  return value === "map" || value === "route" ? value : "guide";
}
