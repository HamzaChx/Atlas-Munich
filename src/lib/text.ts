export const clamp = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

/**
 * The first paragraph of a markdown string as plain text, cut at a word
 * boundary. Used for previews, where emphasis markers and link syntax would
 * otherwise show up as literal asterisks and brackets.
 */
export function plainExcerpt(markdown: string, max = 200): string {
  const firstParagraph = markdown.trim().split(/\n\s*\n/)[0] ?? "";
  const plain = firstParagraph
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]+/g, "")
    .replace(/^\s*[-•]\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= max) return plain;
  const cut = plain.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "")}…`;
}

/**
 * The first sentence, for cards and short answers: a whole thought instead of
 * a cut-off one. A dot after a one- or two-digit number is a German date
 * ("am 1. Januar"), not an end.
 */
export const firstSentence = (text: string) =>
  text.match(/^.+?(?:[!?]|(?<!\b\d{1,2})\.)(?=\s|$)/)?.[0] ?? text;
