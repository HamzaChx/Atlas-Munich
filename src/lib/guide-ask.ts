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
  "find-a-room",
  "rental-application",
  "rental-viewing-and-scams",
  "rental-contract",
  "register-address",
  "registration-exceptions",
  "registration-documents-and-tax-id",
  "student-permit-first-application",
  "student-permit-renewal",
  "permit-pending-travel",
  "student-visa-and-next-steps",
  "university-enrollment",
  "student-deutschlandticket",
  "university-courses-and-exams",
  "university-campus-services",
  "werkstudent-application",
  "student-work-rules",
  "student-pay-and-taxes",
  "public-transport-apps",
  "banking-and-transfers",
  "mobile-and-communication",
  "daily-life-apps",
] as const;

export type GuideAskSlug = (typeof guideAskSlugs)[number];
export type GuideAskPlacement = "guide" | "map" | "route";

export interface GuideSlipContext {
  slug: GuideAskSlug;
  documents: { id: string; checked: boolean }[];
}

export function isGuideAskSlug(value: string | null): value is GuideAskSlug {
  return guideAskSlugs.some((slug) => slug === value);
}

export function guideAskPlacement(value: string | null): GuideAskPlacement {
  return value === "map" || value === "route" ? value : "guide";
}
