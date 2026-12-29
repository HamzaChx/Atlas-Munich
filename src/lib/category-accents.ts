import type { CategoryKey } from "@/types";

/**
 * One flat hue per guide category, matching the /guides index, so a topic
 * wears the same colour wherever it appears. Literal class strings, so
 * Tailwind can see every one of them; `line` and `pale` are the raw tokens
 * for CSS that draws.
 */
export interface CategoryAccent {
  tint: string;
  acc: string;
  dot: string;
  line: string;
  /** The raw tint token, the pale partner of `line`. */
  pale: string;
}

const accent = (hue: string): CategoryAccent => ({
  tint: `bg-tint-${hue}`,
  acc: `text-acc-${hue}`,
  dot: `bg-acc-${hue}`,
  line: `var(--acc-${hue})`,
  pale: `var(--tint-${hue})`,
});

/* Spelled out in full below as well: Tailwind only generates classes it can
   find as complete strings in the source.
   bg-tint-terra text-acc-terra bg-acc-terra
   bg-tint-blue text-acc-blue bg-acc-blue
   bg-tint-green text-acc-green bg-acc-green
   bg-tint-plum text-acc-plum bg-acc-plum
   bg-tint-saffron text-acc-saffron bg-acc-saffron
   bg-tint-teal text-acc-teal bg-acc-teal */
export const CATEGORY_ACCENTS: Record<CategoryKey, CategoryAccent> = {
  "rent-housing": accent("saffron"),
  "kvr-residence": accent("blue"),
  "university-life": accent("plum"),
  career: accent("terra"),
  "useful-apps": accent("teal"),
  "health-insurance": accent("green"),
  "halal-food": accent("teal"),
};

export const GUIDE_ART: Record<CategoryKey, string> = {
  "rent-housing": "/illustrations/housing.webp",
  "kvr-residence": "/illustrations/paperwork.webp",
  "university-life": "/illustrations/study.webp",
  career: "/illustrations/work.webp",
  "useful-apps": "/illustrations/map.webp",
  "health-insurance": "/illustrations/health.webp",
  "halal-food": "/illustrations/map.webp",
};
