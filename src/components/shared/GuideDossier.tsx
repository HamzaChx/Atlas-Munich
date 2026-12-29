"use client";

// ============================================
// Atlas Munich – "Before you go"
//
// The summary a newcomer needs the night before an appointment: the deadline,
// the cost, where to go, and a checklist of what to bring. It opens the guide
// because that is the panic question; the prose below explains.
//
// It is a white sheet lying on the guide's coloured head. On wide screens the facts sit
// left and the checklist right, so both fit one look.
//
// Ticks live in this browser only, keyed by document id so they survive a
// language switch. If storage is blocked they still work for the visit.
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
import type { CategoryAccent } from "@/lib/category-accents";

interface GuideDossierProps {
  slug: string;
  guideTitle: string;
  dossier: Dossier;
  /** The guide's topic colour. */
  accent: Pick<CategoryAccent, "acc" | "dot">;
  verifiedAt: string;
  source: { title: string; url: string };
  className?: string;
}

const storageKey = (slug: string) => `atlas:dossier:${slug}`;

function readTicks(slug: string, validIds: string[]): Set<string> {
  try {
    const raw = window.localStorage.getItem(storageKey(slug));
    const ids: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(ids)) return new Set();
    return new Set(ids.filter((id): id is string => validIds.includes(id)));
  } catch {
    return new Set();
  }
}

function writeTicks(slug: string, ticks: Set<string>) {
  try {
    if (ticks.size === 0) window.localStorage.removeItem(storageKey(slug));
    else window.localStorage.setItem(storageKey(slug), JSON.stringify([...ticks]));
  } catch {
    // Private mode or blocked storage: ticks last for this visit only.
  }
}

export function GuideDossier({
  slug,
  guideTitle,
  dossier,
  accent,
  verifiedAt,
  source,
  className,
}: GuideDossierProps) {
  const t = useTranslations("guidePage.dossier");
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
  const total = dossier.documents.length;
  const done = ticks.size;
  const allDone = total > 0 && done === total;
  // "If it applies" only means something next to items that are not optional.
  const markOptional = dossier.documents.some((d) => !d.optional);

  const { acc, dot: accBg } = accent;

  return (
    <section
      ref={sheetRef}
      aria-labelledby={headingId}
      className={cn("dossier-sheet atlas-panel px-4 py-5 sm:p-8", className)}
    >
      {/* Print only: the sheet has to say what it is once it leaves the screen. */}
      <p className="dossier-print-only mb-1 font-display text-lg font-semibold text-foreground">
        {guideTitle}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h2
          id={headingId}
          className="display-wide font-display text-2xl font-semibold tracking-[-0.03em] text-zinc-900 sm:text-3xl"
        >
          {t("title")}
        </h2>
      </div>

      <div
        className={cn(
          "mt-6 grid grid-cols-1 gap-8 [overflow-wrap:anywhere] lg:gap-16",
          dossier.facts.length > 0 && total > 0 && "lg:grid-cols-2"
        )}
      >
        {/* Facts */}
        {dossier.facts.length > 0 && (
          <dl className="grid grid-cols-1 content-start gap-y-4 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-x-6">
            {dossier.facts.map((fact) => (
              <div key={fact.id} className="contents">
                <dt className={cn("text-[0.9375rem] font-semibold sm:pt-0.5", acc)}>
                  {t(`kinds.${fact.kind}`)}
                </dt>
                <dd
                  className={cn(
                    "-mt-3.5 text-[1.0625rem] leading-relaxed text-zinc-800 text-pretty sm:mt-0",
                    fact.kind === "deadline" && "font-semibold text-zinc-900"
                  )}
                >
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Documents */}
        {total > 0 && (
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="display-wide font-display text-xl font-semibold tracking-[-0.025em] text-zinc-900">
                {documentsMode === "bring" ? t("documentsBring") : t("documentsPrepare")}
              </h3>
              <p
                aria-live="polite"
                className={cn("dossier-screen-only text-sm font-semibold tabular-nums", acc)}
              >
                {t("progress", { done, total })}
              </p>
            </div>

            <ul className="mt-3 -mx-3">
              {dossier.documents.map((doc) => {
                const checked = ticks.has(doc.id);
                return (
                  <li key={doc.id}>
                    <label className="group flex min-h-11 cursor-pointer items-start gap-3.5 rounded-2xl px-3 py-2.5 transition-colors hover:bg-muted">
                      <input
                        type="checkbox"
                        className="peer sr-only"
                        checked={checked}
                        onChange={() => toggle(doc.id)}
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "dossier-box mt-[0.2rem] flex h-[1.375rem] w-[1.375rem] shrink-0 items-center justify-center rounded-md border-2 transition-[background-color,border-color] duration-150 ease-out",
                          "peer-focus-visible:ring-2 peer-focus-visible:ring-zellige/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background",
                          checked ? cn(accBg, "border-transparent") : cn(acc, "border-current/45")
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
                      <span className="min-w-0 [overflow-wrap:anywhere]">
                        <span
                          className={cn(
                            "font-semibold text-zinc-900 transition-opacity duration-150",
                            checked && "opacity-60"
                          )}
                        >
                          {doc.label}
                        </span>
                        {markOptional && doc.optional && (
                          <span className={cn("ml-2 text-xs font-semibold", acc)}>
                            {t("optional")}
                          </span>
                        )}
                        {doc.note && (
                          <span
                            className={cn(
                              "mt-0.5 block text-[0.9375rem] leading-relaxed text-zinc-700 text-pretty transition-opacity duration-150",
                              checked && "opacity-60"
                            )}
                          >
                            {doc.note}
                          </span>
                        )}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>

            <div className="dossier-screen-only mt-2 flex min-h-6 flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
              {allDone && (
                <p className={cn("inline-flex items-center gap-1.5 font-semibold", acc)}>
                  <CheckIcon className="h-4 w-4" weight="bold" aria-hidden="true" />
                  {documentsMode === "bring" ? t("readyBring") : t("readyPrepare")}
                </p>
              )}
              {done > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  className="font-semibold text-zinc-700 underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current"
                >
                  {t("reset")}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="dossier-screen-only mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        {dossier.action && (
          <a
            href={dossier.action.url}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants()}
          >
            {dossier.action.title}
            <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
        {total > 0 && (
          <button
            type="button"
            onClick={printSheet}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current",
              acc
            )}
          >
            <PrinterIcon className="h-4 w-4" aria-hidden="true" />
            {t("print")}
          </button>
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
