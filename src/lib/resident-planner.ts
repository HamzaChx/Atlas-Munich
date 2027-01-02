import { residentPlans, type ResidentPlan } from "@/data/resident-plans";

export type PlanPreferences = {
  area: string;
  areas?: readonly string[];
  minutes: number;
  free: boolean;
  indoors: boolean;
  nearby?: boolean;
};

function normalizeSearch(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replaceAll("ß", "ss");
}

export function matchPlans(
  preferences: PlanPreferences,
  question = "",
  theme = "",
  requireMatch = false
) {
  const tokens = normalizeSearch(question).match(/[\p{L}\p{N}]{3,}/gu) ?? [];
  const score = (plan: ResidentPlan) => {
    const index = normalizeSearch(
      [
        plan.area,
        plan.title,
        plan.theme,
        plan.weather,
        plan.travel ? "day trip near Munich " + plan.travel.service : "",
        ...plan.stops.map((stop) => stop.name),
      ].join(" ")
    );
    return tokens.reduce((sum, token) => sum + Number(index.includes(token)), 0);
  };
  return residentPlans
    .filter(
      (plan) =>
        (!preferences.area || plan.area === preferences.area) &&
        (!preferences.areas || preferences.areas.includes(plan.area)) &&
        (!preferences.minutes || plan.minutes <= preferences.minutes) &&
        (!preferences.free || plan.cost === "Free core route") &&
        (!preferences.indoors || plan.weather === "Works indoors") &&
        (preferences.nearby === undefined || preferences.nearby === Boolean(plan.travel)) &&
        (!theme || plan.theme === theme)
    )
    .map((plan) => ({ plan, score: score(plan) }))
    .filter(({ score }) => !requireMatch || score === tokens.length)
    .sort((a, b) => b.score - a.score)
    .map(({ plan }) => plan);
}

export function tailoredStops(plan: ResidentPlan, omitOptional: boolean) {
  return plan.stops.filter((stop) => !omitOptional || !stop.optional);
}
