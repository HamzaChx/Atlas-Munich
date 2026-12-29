"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { GuideSection } from "@/types";

interface TableOfContentsProps {
  sections: GuideSection[];
  className?: string;
  label?: string;
  /** The topic's tint and accent, worn by the section being read. */
  activeClass: string;
}

export function TableOfContents({ sections, className, label, activeClass }: TableOfContentsProps) {
  const t = useTranslations("guidePage");
  const heading = label ?? t("onThisPage");
  const [activeId, setActiveId] = React.useState<string>("");

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-80px 0px -80% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);

      section.subsections?.forEach((sub) => {
        const subElement = document.getElementById(sub.id);
        if (subElement) observer.observe(subElement);
      });
    });

    return () => observer.disconnect();
  }, [sections]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
  };

  return (
    <nav className={cn("space-y-1", className)} aria-label={t("onThisPage")}>
      {/* Pass label="" when the caller already heads the list itself. */}
      {heading && (
        <p className="mb-3 px-4 font-display text-lg font-bold tracking-[-0.02em] text-zinc-900 dark:text-zinc-50">
          {heading}
        </p>
      )}
      <ul className="space-y-1 text-[0.9375rem]">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(e) => handleClick(e, section.id)}
              className={cn(
                "block rounded-2xl px-4 py-2 leading-snug outline-none transition-colors focus-visible:ring-2 focus-visible:ring-(--guide-accent)",
                activeId === section.id
                  ? cn("font-semibold", activeClass)
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
              )}
            >
              {section.title}
            </a>
            {section.subsections && section.subsections.length > 0 && (
              <ul className="mt-1 space-y-1">
                {section.subsections.map((sub) => (
                  <li key={sub.id}>
                    <a
                      href={`#${sub.id}`}
                      onClick={(e) => handleClick(e, sub.id)}
                      className={cn(
                        "block rounded-2xl py-1.5 pl-8 pr-4 leading-snug outline-none transition-colors focus-visible:ring-2 focus-visible:ring-(--guide-accent)",
                        activeId === sub.id
                          ? cn("font-semibold", activeClass)
                          : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                      )}
                    >
                      {sub.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
