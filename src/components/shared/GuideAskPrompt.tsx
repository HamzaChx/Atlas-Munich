"use client";

import { useEffect, useRef } from "react";
import { track } from "@vercel/analytics";
import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/ssr";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { isGuideAskSlug, type GuideAskPlacement } from "@/lib/guide-ask";
import { cn } from "@/lib/utils";

export function GuideAskPrompt({
  slug,
  placement,
  className,
}: {
  slug: string;
  placement: GuideAskPlacement;
  className?: string;
}) {
  const t = useTranslations("guideAsk");
  const linkRef = useRef<HTMLAnchorElement>(null);
  const seen = useRef(new Set<string>());
  const known = isGuideAskSlug(slug);

  useEffect(() => {
    const link = linkRef.current;
    const id = `${placement}:${slug}`;
    const reported = seen.current;
    if (!known || !link || reported.has(id)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
        reported.add(id);
        track("guide_ask_impression", { guide: slug, placement });
        observer.disconnect();
      },
      { threshold: 0.5 }
    );
    observer.observe(link);
    return () => observer.disconnect();
  }, [known, placement, slug]);

  if (!known) return null;
  return (
    <Link
      ref={linkRef}
      href={{ pathname: "/chat", query: { guide: slug, from: placement } }}
      onClick={() => track("guide_ask_open", { guide: slug, placement })}
      className={cn(
        "flex min-h-11 w-full items-start gap-2.5 rounded-xl border border-zellige/20 bg-zellige-soft px-3 py-2.5 text-sm text-foreground hover:border-zellige focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zellige print:hidden",
        className
      )}
    >
      <ChatCircleTextIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-zellige" />
      <span className="min-w-0">
        <span className="block font-semibold text-zellige">{t("label")}</span>
        <span className="block font-medium">{t(`prompts.${slug}`)}</span>
      </span>
    </Link>
  );
}
