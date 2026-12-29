import type { FaqTopicKey } from "@/lib/faq-topics";
import { TOPIC_ACCENTS } from "@/lib/faq-accents";
import { cn } from "@/lib/utils";

/**
 * One question, shared by /faq and the end of every guide. A native <details>,
 * so it opens without script. The marker is a `+` that turns 45 degrees, and
 * an open question takes its topic's colour.
 */
export function FaqItem({
  faq,
  topic,
  className,
}: {
  faq: { id: string; question: string; answer: string };
  topic: FaqTopicKey;
  className?: string;
}) {
  const accent = TOPIC_ACCENTS[topic];
  return (
    <details
      id={faq.id}
      style={{ "--topic-tint": accent.pale } as React.CSSProperties}
      className={cn("group atlas-panel open:bg-(--topic-tint)", className)}
    >
      <summary className="flex cursor-pointer list-none items-start gap-4 rounded-2xl px-5 py-4 outline-none focus-visible:ring-2 focus-visible:ring-zellige/50 sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
        <span className="flex-1 text-pretty text-base font-semibold leading-snug text-zinc-900 sm:text-lg sm:leading-snug">
          {faq.question}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "text-2xl leading-none transition-transform duration-150 group-open:rotate-45",
            accent.acc
          )}
        >
          +
        </span>
      </summary>
      <p className="max-w-[44rem] text-pretty px-5 pb-5 leading-relaxed text-zinc-800 sm:px-6 sm:pb-6">
        {faq.answer}
      </p>
    </details>
  );
}
