"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

interface TableOfContentsProps {
  sections: { id: string; title: string }[];
  /** Number the entries like the steps they lead to. */
  ordered?: boolean;
  /** False when the caller already heads the list itself. */
  headed?: boolean;
  className?: string;
}

export function TableOfContents({
  sections,
  ordered,
  headed = true,
  className,
}: TableOfContentsProps) {
  const t = useTranslations("guidePage");
  const [activeId, setActiveId] = React.useState<string>("");

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-80px 0px -80% 0px", threshold: 0 }
    );
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav className={className} aria-label={t("onThisPage")}>
      {headed && (
        <p className="mb-2 font-display text-lg font-semibold tracking-[-0.02em] text-zinc-900">
          {t("onThisPage")}
        </p>
      )}
      <ol className="text-[0.9375rem]">
        {sections.map((section, index) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={activeId === section.id ? "location" : undefined}
              className={cn(
                "flex gap-2.5 rounded-md py-1.5 leading-snug outline-none transition-colors focus-visible:ring-2 focus-visible:ring-zellige",
                activeId === section.id
                  ? "font-semibold text-zellige"
                  : "text-zinc-600 hover:text-zinc-900"
              )}
            >
              {ordered && <span className="tabular-nums">{index + 1}</span>}
              {section.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
