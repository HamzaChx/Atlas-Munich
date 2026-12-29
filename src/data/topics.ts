import type { CategoryKey } from "@/types";

/**
 * The five topics a newcomer starts from, in the order they come up, and where
 * each one leads. Home and the footer both read this list, and the names come
 * from `categories`, so a topic has one name and one destination everywhere.
 */
export const START_TOPICS: { key: CategoryKey; href: string }[] = [
  { key: "rent-housing", href: "/guides/find-apartment-munich" },
  { key: "kvr-residence", href: "/guides#kvr-residence" },
  { key: "health-insurance", href: "/guides/student-health-insurance" },
  { key: "university-life", href: "/guides/student-life-munich" },
  { key: "career", href: "/guides#career" },
];
