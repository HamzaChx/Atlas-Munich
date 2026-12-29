// ============================================
// Atlas Munich – "Still have a question? Ask Dalilah"
//
// Once, after the last step: the reader is done reading and knows what is
// still open. The button opens the owning persona's dedicated chat through its
// ?q= seed (DedicatedChat sends it once, then drops it from the URL).
// ============================================

import Image from "next/image";

import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { GuidePersona } from "@/lib/guide-personas";
import { cn } from "@/lib/utils";

interface GuideAskProps {
  persona: GuidePersona;
  title: string;
  /** "Ask Dalilah" */
  label: string;
  /** What the chat opens with. */
  question: string;
  className?: string;
}

export function GuideAsk({ persona, title, label, question, className }: GuideAskProps) {
  return (
    <div
      className={cn(
        "no-print atlas-panel flex flex-wrap items-center gap-x-4 gap-y-3 p-4 sm:px-5",
        className
      )}
    >
      <Image
        src={persona.avatar}
        alt=""
        width={112}
        height={112}
        sizes="56px"
        className="size-14 object-contain"
      />
      <p className="flex-1 text-lg font-semibold leading-snug text-zinc-900">{title}</p>
      <Link
        href={`${persona.chatPath}?q=${encodeURIComponent(question)}`}
        className={buttonVariants({ variant: "secondary" })}
      >
        {label}
      </Link>
    </div>
  );
}
