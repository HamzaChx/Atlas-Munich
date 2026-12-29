"use client";

import { useMemo } from "react";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Printer } from "lucide-react";

import { PageHead } from "@/components/shared/PageHead";
import { cn } from "@/lib/utils";
import { LEGAL, fillLegalTokens } from "@/lib/legal-config";

/* ------------------------------------------------------------------ types */

export type LegalBlock =
  | { t: "p"; x: string }
  | { t: "h"; x: string }
  | { t: "list"; x: string[] }
  | { t: "defs"; x: { k: string; v: string }[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "note"; x: string }
  | { t: "controller" }
  | { t: "authority" };

export type LegalSection = {
  id: string;
  title: string;
  summary: string;
  blocks: LegalBlock[];
};

export type LegalAccent = { tint: string; text: string; dot: string };

/* The six brand hues, cycled when a section has no explicit accent. */
const FALLBACK_ACCENTS: LegalAccent[] = [
  { tint: "bg-zellige-soft", text: "text-zellige", dot: "bg-zellige" },
  { tint: "bg-tint-blue", text: "text-acc-blue", dot: "bg-acc-blue" },
  { tint: "bg-tint-terra", text: "text-acc-terra", dot: "bg-acc-terra" },
  { tint: "bg-tint-green", text: "text-acc-green", dot: "bg-acc-green" },
  { tint: "bg-tint-plum", text: "text-acc-plum", dot: "bg-acc-plum" },
  { tint: "bg-tint-saffron", text: "text-acc-saffron", dot: "bg-acc-saffron" },
];

/* ------------------------------------------------------------ small parts */

/** Provider identification card, driven by legal-config rather than i18n. */
function ControllerCard() {
  return (
    <div className="mt-4 rounded-2xl bg-muted p-5">
      <div className="min-w-0 text-base leading-relaxed">
        <p className="font-semibold text-zinc-900 dark:text-zinc-50">{LEGAL.entity}</p>
        <p className="text-zinc-600 dark:text-zinc-400">{LEGAL.operator}</p>
        <a
          href={`mailto:${LEGAL.email}`}
          className="mt-2 inline-flex items-center gap-1.5 font-semibold text-zellige transition-opacity hover:opacity-80"
        >
          {LEGAL.email}
        </a>
      </div>
    </div>
  );
}

/** Supervisory authority card for the Art. 77 GDPR right of complaint. */
function AuthorityCard({ labels }: { labels: Record<string, string> }) {
  const authority = LEGAL.supervisoryAuthority;

  return (
    <div className="mt-4 rounded-2xl bg-muted p-5">
      <div className="min-w-0 text-base leading-relaxed">
        <p className="text-zinc-600 dark:text-zinc-400">{labels.authority}</p>
        <p className="mt-1 font-semibold text-zinc-900 dark:text-zinc-50">{authority.name}</p>
        <div className="mt-1 text-zinc-600 dark:text-zinc-400">
          {authority.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p>{authority.phone}</p>
        </div>
        <a
          href={authority.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block font-semibold text-zellige transition-opacity hover:opacity-80"
        >
          {authority.url.replace(/^https?:\/\//, "")}
        </a>
      </div>
    </div>
  );
}

function Blocks({
  blocks,
  accent,
  labels,
}: {
  blocks: LegalBlock[];
  accent: LegalAccent;
  labels: Record<string, string>;
}) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        switch (block.t) {
          case "h":
            return (
              <h3 key={i} className="pt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {fillLegalTokens(block.x)}
              </h3>
            );

          case "p":
            return (
              <p key={i} className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                {fillLegalTokens(block.x)}
              </p>
            );

          case "list":
            return (
              <ul key={i} className="space-y-2.5">
                {block.x.map((item, j) => (
                  <li key={j} className="flex gap-3 text-base leading-relaxed">
                    <span
                      className={cn("mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full", accent.dot)}
                      aria-hidden="true"
                    />
                    <span className="text-zinc-700 dark:text-zinc-300">
                      {fillLegalTokens(item)}
                    </span>
                  </li>
                ))}
              </ul>
            );

          case "defs":
            return (
              <dl key={i} className="space-y-2.5">
                {block.x.map((row, j) => (
                  <div key={j} className="rounded-2xl bg-muted p-4">
                    <dt className={cn("text-base font-semibold", accent.text)}>
                      {fillLegalTokens(row.k)}
                    </dt>
                    <dd className="mt-1 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {fillLegalTokens(row.v)}
                    </dd>
                  </div>
                ))}
              </dl>
            );

          case "table":
            return (
              <div
                key={i}
                // Wider than a phone, so it scrolls; focusable so a keyboard
                // can scroll it too.
                tabIndex={0}
                role="region"
                aria-label={block.head.join(", ")}
                className="-mx-1 overflow-x-auto rounded-xl px-1 py-1 outline-none focus-visible:ring-2 focus-visible:ring-zellige"
              >
                <table className="w-full min-w-[38rem] border-collapse text-left text-[0.9375rem]">
                  <thead>
                    <tr className={accent.tint}>
                      {block.head.map((cell) => (
                        <th
                          key={cell}
                          scope="col"
                          className={cn(
                            "px-3.5 py-2.5 font-semibold first:rounded-l-xl last:rounded-r-xl",
                            accent.text
                          )}
                        >
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, j) => (
                      <tr
                        key={j}
                        className="border-b border-zinc-100 last:border-0 dark:border-border"
                      >
                        {row.map((cell, k) => (
                          <td
                            key={k}
                            className={cn(
                              "px-3.5 py-3 align-top leading-relaxed",
                              k === 0
                                ? "font-semibold text-zinc-900 dark:text-zinc-50"
                                : "text-zinc-600 dark:text-zinc-400"
                            )}
                          >
                            {fillLegalTokens(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case "note":
            return (
              <div key={i} className={cn("rounded-2xl p-4 sm:p-5", accent.tint)}>
                <p className={cn("text-base font-medium leading-relaxed", accent.text)}>
                  {fillLegalTokens(block.x)}
                </p>
              </div>
            );

          case "controller":
            return <ControllerCard key={i} />;

          case "authority":
            return <AuthorityCard key={i} labels={labels} />;

          default:
            return null;
        }
      })}
    </div>
  );
}

/* ----------------------------------------------------------------- shell */

const siblingLink =
  "inline-flex min-h-12 items-center rounded-md font-semibold text-zinc-900 underline decoration-current/30 underline-offset-4 outline-none transition-colors hover:decoration-current focus-visible:ring-2 focus-visible:ring-zellige dark:text-zinc-50";

export function LegalDocument({
  namespace,
  version,
  effective,
  accents,
  sibling,
}: {
  /** i18n namespace holding title, subtitle, ui.* and sections[]. */
  namespace: string;
  version: string;
  effective: string;
  /** Optional per-section hue, keyed by section id. */
  accents?: Record<string, LegalAccent>;
  sibling: { href: string; label: string };
}) {
  const t = useTranslations(namespace);
  const sections = t.raw("sections") as LegalSection[];

  const labels = useMemo(
    () => ({
      contents: t("ui.contents"),
      section: t("ui.section"),
      of: t("ui.of"),
      readAll: t("ui.readAll"),
      readOne: t("ui.readOne"),
      print: t("ui.print"),
      previous: t("ui.previous"),
      next: t("ui.next"),
      version: t("ui.version"),
      effective: t("ui.effective"),
      authority: t("ui.authority"),
      questionsTitle: t("ui.questionsTitle"),
      questionsBody: t("ui.questionsBody"),
      writeUs: t("ui.writeUs"),
    }),
    [t]
  );

  const accentFor = (id: string, index: number): LegalAccent => {
    return accents?.[id] ?? FALLBACK_ACCENTS[index % FALLBACK_ACCENTS.length];
  };

  const effectiveDate = new Intl.DateTimeFormat(useLocale(), {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(effective));

  return (
    <div className="min-h-screen bg-ground">
      <PageHead title={`${t("title")} ${t("titleHighlight")}`} subtitle={t("subtitle")}>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex min-h-12 items-center gap-2 rounded-full bg-tint-blue px-6 font-semibold text-acc-blue outline-none focus-visible:ring-2 focus-visible:ring-zellige"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          {labels.print}
        </button>
        <Link href={sibling.href} className={cn("no-print", siblingLink)}>
          {sibling.label}
        </Link>
      </PageHead>

      {/* ========== DOCUMENT ========== */}
      <section id="legal-body" className="page-shell scroll-mt-24 pb-20 sm:pb-28">
        <p className="mb-12 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem] text-zinc-600 dark:text-zinc-400">
          <span>
            {labels.version} {version}
          </span>
          <span>
            {labels.effective} <time dateTime={effective}>{effectiveDate}</time>
          </span>
        </p>
        <div>
          {/* The document itself */}
          <div>
            {sections.map((section, index) => {
              const accent = accentFor(section.id, index);

              return (
                <article
                  key={section.id}
                  id={section.id}
                  className={cn(
                    "grid scroll-mt-24 gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] print:mb-8 print:block",
                    index > 0 && "mt-12 border-t border-border pt-12"
                  )}
                >
                  <header>
                    <h2 className="display-wide text-balance font-display text-2xl font-extrabold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-[1.75rem] dark:text-zinc-50">
                      <span className={cn("mr-2 tabular-nums", accent.text)}>{index + 1}.</span>
                      {section.title}
                    </h2>
                    <p className="mt-2 max-w-[26rem] text-pretty leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {section.summary}
                    </p>
                  </header>

                  <Blocks blocks={section.blocks} accent={accent} labels={labels} />
                </article>
              );
            })}
          </div>
        </div>

        {/* ========== CONTACT ========== */}
        <div className="no-print mt-20 rounded-[2rem] bg-tint-saffron p-6 sm:mt-28 sm:p-12">
          <h2 className="display-section max-w-[18ch] text-zinc-900 dark:text-zinc-50">
            {labels.questionsTitle}
          </h2>
          <p className="mt-4 max-w-[38rem] text-pretty text-lg leading-relaxed text-zinc-700 dark:text-zinc-200">
            {labels.questionsBody}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={`mailto:${LEGAL.email}`}
              className="inline-flex min-h-12 items-center rounded-full bg-acc-saffron px-6 font-semibold text-card outline-none focus-visible:ring-2 focus-visible:ring-acc-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-tint-saffron"
            >
              {labels.writeUs}
            </a>
            <Link href={sibling.href} className={siblingLink}>
              {sibling.label}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
