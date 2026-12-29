"use client";

// ============================================
// Atlas Munich – common questions on the guides page
//
// Pick a topic by its drawing, then a question. The answer opens on the page
// itself: beside the list on wide screens, under its question on narrow ones.
// It is the same markup in both, placed by the grid. The first sentence of an
// answer is the answer, so it is set large and the rest explains it.
// ============================================

import * as React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRightIcon, CaretRightIcon } from "@phosphor-icons/react/dist/ssr";

import { Link } from "@/i18n/navigation";
import { GUIDE_ART } from "@/lib/category-accents";
import { groupFaqsByTopic, type FaqTopicKey } from "@/lib/faq-topics";
import { firstSentence } from "@/lib/text";
import { cn } from "@/lib/utils";
import type { FAQ } from "@/types";

/** The topic's drawing. Food has none of its own, so it borrows the tea table
    from the home page, cropped to a round. */
function TopicArt({ topic, className }: { topic: FaqTopicKey; className?: string }) {
  const food = topic === "general";
  return (
    <Image
      src={food ? "/illustrations/balcony.webp" : GUIDE_ART[topic]}
      alt=""
      width={food ? 1536 : 256}
      height={food ? 1024 : 256}
      sizes={food ? "240px" : "128px"}
      className={cn(
        "shrink-0",
        food ? "rounded-full object-cover object-[45%_100%]" : "object-contain",
        className
      )}
    />
  );
}

export function QuestionExplorer({ faqs }: { faqs: FAQ[] }) {
  const t = useTranslations("hubs");
  const tTopics = useTranslations("categories");
  const groups = React.useMemo(() => groupFaqsByTopic(faqs), [faqs]);
  const [topic, setTopic] = React.useState<FaqTopicKey>(groups[0].key);
  /** Null only on narrow screens, where a second tap closes the answer. */
  const [open, setOpen] = React.useState<string | null>(groups[0].faqs[0].id);
  const root = React.useRef<HTMLDivElement>(null);

  /* Links to one question (`/guides#faq-kvr-3`) open it once mounted. */
  React.useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const group = groups.find((g) => g.faqs.some((faq) => faq.id === id));
      if (!group) return;
      setTopic(group.key);
      setOpen(id);
      requestAnimationFrame(() => root.current?.scrollIntoView({ block: "start" }));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [groups]);

  const nameOf = (key: FaqTopicKey) =>
    key === "general" ? t("faqFoodTopic") : tTopics(`${key}.title`);
  const current = groups.find((group) => group.key === topic)!;

  const toggle = (id: string) => {
    const beside = window.matchMedia("(min-width: 64rem)").matches;
    setOpen(open === id && !beside ? null : id);
  };

  return (
    <div ref={root} className="scroll-mt-28">
      {/* On phones the row scrolls; the width leaves part of the next topic showing. */}
      <div
        role="group"
        aria-label={t("faqTopics")}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-3 sm:px-0 lg:grid-cols-7 [&::-webkit-scrollbar]:hidden"
      >
        {groups.map(({ key, faqs: questions }) => (
          <button
            key={key}
            type="button"
            aria-pressed={topic === key}
            onClick={() => {
              setTopic(key);
              setOpen(questions[0].id);
            }}
            className="group flex w-[max(6.25rem,calc((100vw-2.75rem)/3.45))] shrink-0 flex-col items-center gap-1 rounded-2xl border border-transparent px-2 py-3 text-center outline-none transition-colors hover:bg-zellige-soft/60 focus-visible:ring-2 focus-visible:ring-zellige aria-pressed:bg-zellige-soft sm:w-auto"
          >
            <TopicArt
              topic={key}
              className="size-16 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 lg:size-20"
            />
            <span className="font-semibold leading-tight tracking-tight group-aria-pressed:text-zellige">
              {nameOf(key)}
            </span>
            <span className="text-sm text-zinc-600">
              {t("faqTopicCount", { count: questions.length })}
            </span>
          </button>
        ))}
      </div>

      {/* From lg the questions take the first column and the open answer spans
          every row of the second; the last, empty row takes up its extra height.
          It stays in view while a long list of questions scrolls by. */}
      <div
        key={topic}
        style={{ "--rows": current.faqs.length } as React.CSSProperties}
        className="mt-4 grid gap-x-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[repeat(var(--rows),auto)_1fr]"
      >
        {current.faqs.map((faq) => {
          const active = open === faq.id;
          const short = firstSentence(faq.answer);
          const rest = faq.answer.slice(short.length).trim();
          return (
            <React.Fragment key={faq.id}>
              <button
                type="button"
                aria-expanded={active}
                aria-controls={`answer-${faq.id}`}
                onClick={() => toggle(faq.id)}
                className={cn(
                  "flex min-h-14 w-full items-center justify-between gap-4 rounded-xl px-3 py-3 text-left text-pretty text-[1.0625rem] font-semibold leading-snug outline-none transition-colors focus-visible:ring-2 focus-visible:ring-zellige lg:col-start-1",
                  active ? "text-zellige lg:bg-zellige-soft" : "hover:text-zellige"
                )}
              >
                {faq.question}
                <CaretRightIcon
                  size={18}
                  weight="bold"
                  aria-hidden="true"
                  className={cn(
                    "shrink-0 transition-transform max-lg:rotate-90",
                    active ? "max-lg:-rotate-90" : "text-zinc-400"
                  )}
                />
              </button>
              <div
                id={`answer-${faq.id}`}
                hidden={!active}
                className="mb-3 rounded-2xl bg-zellige-soft p-5 motion-safe:animate-in motion-safe:fade-in-0 sm:p-8 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:row-end-[-1] lg:mb-0 lg:self-start lg:p-10"
              >
                <div className="flex flex-col lg:min-h-[22rem]">
                  <p
                    className={cn(
                      "font-display font-semibold text-pretty",
                      short.length <= 60
                        ? "text-[clamp(2rem,4.6vw,3.75rem)] leading-[1.04] tracking-[-0.045em]"
                        : short.length <= 130
                          ? "text-[clamp(1.375rem,2.5vw,2.125rem)] leading-[1.18] tracking-[-0.035em]"
                          : "text-[clamp(1.125rem,1.7vw,1.5rem)] leading-[1.35] tracking-[-0.02em]"
                    )}
                  >
                    {short}
                  </p>
                  {rest && (
                    <p className="mt-4 max-w-[38rem] text-pretty text-[1.0625rem] leading-relaxed text-zinc-700 lg:mt-6 lg:text-lg lg:leading-relaxed">
                      {rest}
                    </p>
                  )}
                  <div className="mt-auto flex items-end justify-between gap-6 pt-4">
                    {topic === "general" ? (
                      <Link href="/map" className={moreLink}>
                        {t("faqOpenMap")} <ArrowRightIcon size={18} aria-hidden="true" />
                      </Link>
                    ) : (
                      /* A plain link: the guide list above follows the hash. */
                      <a href={`#${topic}`} className={moreLink}>
                        {t("faqGuides", { topic: nameOf(topic) })}{" "}
                        <ArrowRightIcon size={18} aria-hidden="true" />
                      </a>
                    )}
                    <TopicArt topic={topic} className="hidden size-32 lg:block" />
                  </div>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      {/* The other topics' answers stay in the prerendered page, so search
          engines read every one of them. */}
      <div hidden>
        {groups
          .filter((group) => group.key !== topic)
          .map((group) => (
            <div key={group.key}>
              <h3>{nameOf(group.key)}</h3>
              {group.faqs.map((faq) => (
                <div key={faq.id}>
                  <p>{faq.question}</p>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
}

const moreLink =
  "inline-flex min-h-11 items-center gap-1.5 font-semibold text-zellige underline-offset-4 hover:underline";
