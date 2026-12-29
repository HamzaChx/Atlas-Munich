import type { CategoryKey } from "@/types";

/**
 * One hue per topic, for the guide tree only: there the colour tells the
 * branches apart. Everywhere else a topic is named, not coloured. Literal
 * class strings, so Tailwind can see every one of them; `line` and `pale` are
 * the raw tokens for the drawing.
 */
interface CategoryAccent {
  acc: string;
  line: string;
  pale: string;
}

const accent = (acc: string, hue: string): CategoryAccent => ({
  acc,
  line: `var(--acc-${hue})`,
  pale: `var(--tint-${hue})`,
});

export const CATEGORY_ACCENTS: Record<CategoryKey, CategoryAccent> = {
  "rent-housing": accent("text-acc-saffron", "saffron"),
  "kvr-residence": accent("text-acc-blue", "blue"),
  "university-life": accent("text-acc-plum", "plum"),
  career: accent("text-acc-terra", "terra"),
  "useful-apps": accent("text-acc-teal", "teal"),
  "health-insurance": accent("text-acc-green", "green"),
  "halal-food": accent("text-acc-teal", "teal"),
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
