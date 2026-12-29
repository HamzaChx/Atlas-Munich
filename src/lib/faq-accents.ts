// One hue per FAQ topic, the same one the topic wears everywhere else.
import type { FaqTopicKey } from "@/lib/faq-topics";

/** Literal classes, including the open-state variants, so Tailwind can see them. */
export const TOPIC_ACCENTS: Record<
  FaqTopicKey,
  { tint: string; acc: string; dot: string; openBg: string; openAcc: string }
> = {
  /* No topic of its own, so no hue of its own: six hues, six topics. */
  general: {
    tint: "bg-zinc-200/70 dark:bg-zinc-800",
    acc: "text-zinc-800 dark:text-zinc-100",
    dot: "bg-zinc-500 dark:bg-zinc-300",
    openBg: "open:bg-zinc-200/70 dark:open:bg-zinc-800",
    openAcc: "group-open:text-zinc-900 dark:group-open:text-zinc-50",
  },
  "rent-housing": {
    tint: "bg-tint-terra",
    acc: "text-acc-terra",
    dot: "bg-acc-terra",
    openBg: "open:bg-tint-terra",
    openAcc: "group-open:text-acc-terra",
  },
  "kvr-residence": {
    tint: "bg-tint-blue",
    acc: "text-acc-blue",
    dot: "bg-acc-blue",
    openBg: "open:bg-tint-blue",
    openAcc: "group-open:text-acc-blue",
  },
  "university-life": {
    tint: "bg-tint-green",
    acc: "text-acc-green",
    dot: "bg-acc-green",
    openBg: "open:bg-tint-green",
    openAcc: "group-open:text-acc-green",
  },
  "health-insurance": {
    tint: "bg-tint-teal",
    acc: "text-acc-teal",
    dot: "bg-acc-teal",
    openBg: "open:bg-tint-teal",
    openAcc: "group-open:text-acc-teal",
  },
  career: {
    tint: "bg-tint-plum",
    acc: "text-acc-plum",
    dot: "bg-acc-plum",
    openBg: "open:bg-tint-plum",
    openAcc: "group-open:text-acc-plum",
  },
  "useful-apps": {
    tint: "bg-tint-saffron",
    acc: "text-acc-saffron",
    dot: "bg-acc-saffron",
    openBg: "open:bg-tint-saffron",
    openAcc: "group-open:text-acc-saffron",
  },
  "halal-food": {
    tint: "bg-tint-green",
    acc: "text-acc-green",
    dot: "bg-acc-green",
    openBg: "open:bg-tint-green",
    openAcc: "group-open:text-acc-green",
  },
};
