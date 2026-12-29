import type { GuideSection } from "@/types";

/**
 * Everything a section says, as one markdown text, for readers that are not
 * the guide page: the search index and the assistants. The page itself sets
 * the answer and the warning apart.
 */
export function sectionBody({ answer, content, warning }: GuideSection): string {
  return [answer, content, warning].filter(Boolean).join("\n\n");
}
