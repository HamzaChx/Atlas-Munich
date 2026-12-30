import { cn } from "@/lib/utils";

const ABBREVIATION = /\b(?:e\.g|i\.e|ca|Nr|Dr|Prof|St|etc|vs|z\.\s*B|u\.\s*a|bzw|inkl|max|min)\.$/i;

function splitLeadSentence(answer: string): { lead: string; rest: string } {
  const text = answer.trim();
  const pattern = /([.!?])\s+/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    const end = match.index + 1;
    const candidate = text.slice(0, end);
    if (candidate.length >= 12 && !ABBREVIATION.test(candidate)) {
      return { lead: candidate, rest: text.slice(match.index + match[0].length) };
    }
  }
  return { lead: text, rest: "" };
}

/**
 * One question, shared by /faq and the end of every guide. A native <details>,
 * so it opens without script. On phones (7A), the closed card shows the bold
 * first-sentence verdict upfront as a scannable flashcard; tapping opens the
 * supporting details underneath.
 */
export function FaqItem({
  faq,
  className,
}: {
  faq: { id: string; question: string; answer: string };
  className?: string;
}) {
  const { lead, rest } = splitLeadSentence(faq.answer);

  return (
    <details id={faq.id} className={cn("group atlas-panel open:bg-zellige-soft", className)}>
      <summary className="flex cursor-pointer list-none items-start gap-3 rounded-2xl px-4 py-3.5 outline-none focus-visible:ring-2 focus-visible:ring-zellige/50 sm:gap-4 sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="block text-pretty text-xs font-semibold leading-snug text-zinc-600 sm:text-lg sm:leading-snug sm:text-zinc-900">
            {faq.question}
          </span>
          {/* 7A mobile flashcard verdict: visible before tapping */}
          <span className="mt-1 block font-display text-[1.0625rem] font-bold leading-snug tracking-[-0.02em] text-zinc-900 sm:hidden">
            {lead}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="text-2xl leading-none text-zellige transition-transform duration-150 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      {rest ? (
        <p className="max-w-[44rem] text-pretty px-4 pb-4 text-sm leading-relaxed text-zinc-800 sm:px-6 sm:pb-6 sm:text-base">
          <span className="hidden font-semibold text-zinc-900 sm:inline">{lead} </span>
          {rest}
        </p>
      ) : (
        <p className="hidden max-w-[44rem] text-pretty px-6 pb-6 leading-relaxed text-zinc-800 sm:block">
          {faq.answer}
        </p>
      )}
    </details>
  );
}
