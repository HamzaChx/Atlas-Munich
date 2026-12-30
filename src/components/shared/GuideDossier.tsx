"use client";

// ============================================
// Atlas Munich – "Before you go"
//
// The summary a newcomer needs the night before an appointment: the deadline,
// the cost, where to go, and a checklist of what to bring. It opens the guide
// because that is the panic question; the prose below explains.
//
// It is the one coloured piece of the page: a narrow card beside the guide on
// wide screens, above it on phones. The papers everyone needs come first and
// are the only ones that count towards "ready"; the ones that depend on the
// reader's case follow under "If it applies" and can be ticked too.
//
// Ticks are kept in this browser, see src/lib/checklist.ts.
// "Print checklist" prints this card alone on one page (see .print-dossier in
// globals.css); an ordinary Ctrl+P still prints the whole guide.
// ============================================

import { buttonVariants } from "@/components/ui/button";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRightIcon, CheckIcon, PrinterIcon } from "@phosphor-icons/react/dist/ssr";

import { cn } from "@/lib/utils";
import { fmtLongDate } from "@/lib/date";
import type { GuideDossier as Dossier } from "@/types";
import { neededPapers } from "@/lib/guide-text";
import { readTicks, writeTicks } from "@/lib/checklist";

interface GuideDossierProps {
  slug: string;
  guideTitle: string;
  dossier: Dossier;
  verifiedAt: string;
  source: { title: string; url: string };
  className?: string;
  /** Keep the full sheet for print when the route has already shown the facts. */
  checklistOnly?: boolean;
  onReadyChange?: (ready: boolean) => void;
}

export function GuideDossier({
  slug,
  guideTitle,
  dossier,
  verifiedAt,
  source,
  className,
  checklistOnly = false,
  onReadyChange,
}: GuideDossierProps) {
  const t = useTranslations("guidePage.dossier");
  const readyLabel = useTranslations("guidePage.journey")("ready");
  const locale = useLocale();
  const headingId = `dossier-${slug}`;

  const docIds = React.useMemo(() => dossier.documents.map((d) => d.id), [dossier.documents]);
  const [ticks, setTicks] = React.useState<Set<string>>(() => new Set());

  React.useEffect(() => {
    setTicks(readTicks(slug, docIds));
  }, [slug, docIds]);

  const toggle = (id: string) => {
    setTicks((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      writeTicks(slug, next);
      return next;
    });
  };

  const clear = () => {
    const empty = new Set<string>();
    writeTicks(slug, empty);
    setTicks(empty);
  };

  /* The card is cloned into a top-level print root and everything else is
     hidden, so the sheet prints on one page instead of trailing blank pages
     where the hidden guide would have been. */
  const sheetRef = React.useRef<HTMLElement>(null);
  const printSheet = () => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    const html = document.documentElement;
    const printRoot = document.createElement("div");
    printRoot.id = "dossier-print-root";
    printRoot.appendChild(sheet.cloneNode(true));
    document.body.appendChild(printRoot);
    html.classList.add("print-dossier");
    const cleanup = () => {
      html.classList.remove("print-dossier");
      printRoot.remove();
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
  };

  const documentsMode = dossier.documentsMode ?? "bring";
  const needed = neededPapers({ dossier });
  const total = needed.length;
  const done = needed.filter((id) => ticks.has(id)).length;
  const allDone = total > 0 && done === total;
  React.useEffect(() => {
    onReadyChange?.(allDone);
  }, [allDone, onReadyChange]);
  // Without a paper everyone needs there is nothing to set the others apart from.
  const required = dossier.documents.filter((doc) => needed.includes(doc.id));
  const optional = dossier.documents.filter((doc) => !needed.includes(doc.id));

  const renderPapers = (documents: Dossier["documents"]) => (
    <ul className="mt-2">
      {documents.map((doc) => {
        const checked = ticks.has(doc.id);
        return (
          <li key={doc.id}>
            <label className="-mx-2 flex min-h-11 cursor-pointer items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-card/70">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={checked}
                onChange={() => toggle(doc.id)}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "dossier-box mt-px flex h-[1.375rem] w-[1.375rem] shrink-0 items-center justify-center rounded-md border-2 transition-[background-color,border-color] duration-150 ease-out",
                  "peer-focus-visible:ring-2 peer-focus-visible:ring-zellige/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-zellige-soft",
                  checked ? "border-transparent bg-zellige" : "border-zellige/60 bg-card"
                )}
              >
                <CheckIcon
                  weight="bold"
                  className={cn(
                    "h-3.5 w-3.5 text-background transition-opacity duration-150 ease-out",
                    checked ? "opacity-100" : "opacity-0"
                  )}
                />
              </span>
              <span
                className={cn(
                  "min-w-0 transition-opacity duration-150 [overflow-wrap:anywhere]",
                  checked && "opacity-60"
                )}
              >
                <span className="block font-semibold leading-snug text-zinc-900">{doc.label}</span>
                {doc.note && (
                  <span className="mt-0.5 block text-pretty text-[0.9375rem] leading-normal text-zinc-700">
                    {doc.note}
                  </span>
                )}
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section
      ref={sheetRef}
      aria-labelledby={headingId}
      className={cn("dossier-sheet rounded-2xl bg-zellige-soft p-5 sm:p-6", className)}
    >
      {/* Print only: the sheet has to say what it is once it leaves the screen. */}
      <p className="dossier-print-only mb-1 font-display text-lg font-semibold text-foreground">
        {guideTitle}
      </p>

      <h2
        id={headingId}
        className={cn(
          "font-display text-2xl font-semibold tracking-[-0.03em] text-zinc-900",
          checklistOnly && "sr-only print:not-sr-only"
        )}
      >
        {t("title")}
      </h2>

      <div
        className={cn(
          "grid grid-cols-1 gap-x-10 gap-y-7 [overflow-wrap:anywhere]",
          !checklistOnly && "mt-4",
          !checklistOnly && dossier.facts.length > 0 && total > 0 && "sm:grid-cols-2 lg:grid-cols-1"
        )}
      >
        {/* Facts */}
        {(dossier.facts.length > 0 || dossier.action) && (
          <div className={checklistOnly ? "hidden print:block" : undefined}>
            <dl className="space-y-3">
              {dossier.facts.map((fact) => (
                <div key={fact.id}>
                  <dt className="text-[0.9375rem] text-zinc-600">{t(`kinds.${fact.kind}`)}</dt>
                  <dd
                    className={cn(
                      "text-pretty text-base leading-normal text-zinc-900",
                      fact.kind === "deadline" && "font-semibold"
                    )}
                  >
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            {dossier.action && (
              <a
                href={dossier.action.url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  className: "dossier-screen-only mt-5 w-full text-balance text-center",
                })}
              >
                {dossier.action.title}
                <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        {/* Documents */}
        {total > 0 && (
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-zinc-900">
                {documentsMode === "bring" ? t("documentsBring") : t("documentsPrepare")}
              </h3>
              <p
                aria-live="polite"
                className="dossier-screen-only text-sm font-semibold tabular-nums text-zellige"
              >
                {t("progress", { done, total })}
              </p>
            </div>
            {renderPapers(required)}

            {optional.length > 0 && (
              <>
                <h4 className="mt-4 text-[0.9375rem] text-zinc-600">{t("optional")}</h4>
                {renderPapers(optional)}
              </>
            )}

            {allDone && (
              <p className="dossier-screen-only mt-3 flex items-start gap-2 font-semibold leading-snug text-zellige">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0" weight="bold" aria-hidden="true" />
                {checklistOnly
                  ? readyLabel
                  : documentsMode === "bring"
                    ? t("readyBring")
                    : t("readyPrepare")}
              </p>
            )}
            <div className="dossier-screen-only mt-2 flex flex-wrap items-center gap-x-6 text-[0.9375rem]">
              <button
                type="button"
                onClick={printSheet}
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-zellige underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current"
              >
                <PrinterIcon className="h-4 w-4" aria-hidden="true" />
                {t("print")}
              </button>
              {ticks.size > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  className="min-h-11 font-semibold text-zinc-700 underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current"
                >
                  {t("reset")}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Provenance on paper; on screen the head of the guide says it */}
      <p className="dossier-print-only mt-6 text-sm leading-relaxed">
        {t("checked", { source: source.title, date: fmtLongDate(verifiedAt, locale) })}
        <span className="dossier-print-only"> ({source.url})</span>
      </p>
    </section>
  );
}
