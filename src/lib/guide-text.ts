import type { GuideDocument, GuideSection } from "@/types";

/**
 * Everything a section says, as one markdown text, for readers that are not
 * the guide page: the search index and the assistants. The page itself sets
 * the answer and the warning apart.
 */
export function sectionBody({ answer, content, warning }: GuideSection): string {
  return [answer, content, warning].filter(Boolean).join("\n\n");
}

/** The papers every reader needs: all but those marked "if it applies". */
export function neededPapers({
  dossier,
}: {
  dossier?: { documents: readonly GuideDocument[] };
}): string[] {
  const documents = dossier?.documents ?? [];
  const needed = documents.filter((doc) => !doc.optional);
  return (needed.length > 0 ? needed : documents).map((doc) => doc.id);
}
