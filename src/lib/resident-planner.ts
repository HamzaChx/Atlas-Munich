import { residentPlans, type ResidentPlan } from "@/data/resident-plans";

export type PlanPreferences = { area: string; minutes: number; free: boolean; indoors: boolean };

export function matchPlans(
  preferences: PlanPreferences,
  question = "",
  theme = "",
  requireMatch = false
) {
  const tokens =
    question
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .match(/[\p{L}\p{N}]{3,}/gu) ?? [];
  const score = (plan: ResidentPlan) => {
    const index = [
      plan.area,
      plan.title,
      plan.theme,
      plan.weather,
      ...plan.stops.map((stop) => stop.name),
    ]
      .join(" ")
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase();
    return tokens.reduce((sum, token) => sum + Number(index.includes(token)), 0);
  };
  return residentPlans
    .filter(
      (plan) =>
        (!preferences.area || plan.area === preferences.area) &&
        (!preferences.minutes || plan.minutes <= preferences.minutes) &&
        (!preferences.free || plan.cost === "Free core route") &&
        (!preferences.indoors || plan.weather === "Works indoors") &&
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
