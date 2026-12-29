"use client";

// ============================================
// Atlas Munich – inline chat widgets
//
// Fenced blocks emitted by the assistant (```checklist, ```steps, ```facts,
// ```callout, ```letter, ```deadline, ```cost) render as interactive,
// dark-calibrated components inline inside the message bubble.
// ============================================

import { useCallback, useState, type ReactNode } from "react";
import { AlertTriangle, CalendarClock, Check, Copy, Download, Lightbulb, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export const WIDGET_LANGS = [
  "checklist",
  "steps",
  "facts",
  "callout",
  "letter",
  "deadline",
  "cost",
] as const;

export type WidgetLang = (typeof WIDGET_LANGS)[number];

export function isWidgetLang(lang: string | undefined): lang is WidgetLang {
  return Boolean(lang && (WIDGET_LANGS as readonly string[]).includes(lang.toLowerCase()));
}

const SHELL =
  "my-2.5 overflow-hidden rounded-2xl border border-black/[0.07] bg-white/75 dark:border-border dark:bg-black/20";

/** Supports **bold** emphasis inside structured widget lines. */
function inline(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

function parseRows(body: string): string[][] {
  return body
    .split("\n")
    .map((line) => line.replace(/^\s*(?:[-*]|\d+\.)\s+/, "").trim())
    .filter(Boolean)
    .map((line) => line.split("|").map((cell) => cell.trim()));
}

/* ------------------------------------------------------------------ */
/*  1. Checklist                                                       */
/* ------------------------------------------------------------------ */

function ChecklistWidget({ body, linkClass }: { body: string; linkClass: string }) {
  const items = parseRows(body);
  const storageKey = `atlas-checklist:${items
    .map((row) => row[0])
    .join("|")
    .slice(0, 120)}`;

  // Chat bubbles only mount client-side; lazy initializer avoids cascading effect renders.
  const [done, setDone] = useState<Record<number, boolean>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const saved = window.localStorage.getItem(storageKey);
      return saved ? (JSON.parse(saved) as Record<number, boolean>) : {};
    } catch {
      return {};
    }
  });

  const toggle = (index: number) => {
    setDone((prev) => {
      const next = { ...prev, [index]: !prev[index] };
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore private-mode / quota failures.
      }
      return next;
    });
  };

  if (items.length === 0) return null;

  const completed = items.filter((_, i) => done[i]).length;
  const pct = (completed / items.length) * 100;
  const allDone = completed === items.length;

  return (
    <div className={SHELL}>
      <div className="h-1 bg-black/[0.05] dark:bg-foreground/10">
        <div
          className={cn("h-full bg-current transition-[width] duration-300 ease-out", linkClass)}
          style={{ width: `${pct}%` }}
        />
      </div>
      <ul className="divide-y divide-black/[0.05] dark:divide-border/60">
        {items.map(([label, hint], i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={Boolean(done[i])}
              className="flex w-full cursor-pointer items-start gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-black/[0.03] dark:hover:bg-foreground/[0.05]"
            >
              <span
                className={cn(
                  "mt-0.5 flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-md border transition-all duration-200",
                  done[i]
                    ? cn("border-transparent bg-current", linkClass)
                    : "border-zinc-300 dark:border-zinc-600"
                )}
              >
                {done[i] && <Check className="h-3 w-3 text-card" strokeWidth={3} />}
              </span>
              <span className="min-w-0">
                <span
                  className={cn(
                    "block transition-colors",
                    done[i] && "text-zinc-400 line-through dark:text-zinc-500"
                  )}
                >
                  {inline(label)}
                </span>
                {hint && (
                  <span className="mt-0.5 block text-[0.85em] text-zinc-500 dark:text-zinc-400">
                    {inline(hint)}
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-black/[0.05] px-3.5 py-2 text-[0.78em] font-medium tabular-nums text-zinc-500 dark:border-border/60 dark:text-zinc-400">
        {allDone ? (
          <span className={cn("inline-flex items-center gap-1.5 font-semibold", linkClass)}>
            <svg viewBox="-12 -12 24 24" className="h-3.5 w-3.5" aria-hidden="true">
              <rect x="-7" y="-7" width="14" height="14" rx="1" fill="currentColor" />
              <rect
                x="-7"
                y="-7"
                width="14"
                height="14"
                rx="1"
                transform="rotate(45)"
                fill="currentColor"
              />
            </svg>
            All {items.length} ready
          </span>
        ) : (
          <span>
            {completed} / {items.length}
          </span>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  2. Steps Timeline                                                  */
/* ------------------------------------------------------------------ */

function StepsWidget({ body, linkClass }: { body: string; linkClass: string }) {
  const items = parseRows(body);
  if (items.length === 0) return null;

  return (
    <ol className={cn(SHELL, "px-3.5 py-3")}>
      {items.map(([title, detail, when], i) => (
        <li key={i} className="relative flex gap-3 pb-3.5 last:pb-0">
          {i < items.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute left-[10px] top-6 h-[calc(100%-1.25rem)] w-px bg-zinc-200 dark:bg-zinc-700"
            />
          )}
          <span
            className={cn(
              "relative z-[1] mt-0.5 flex h-[22px] w-[22px] flex-shrink-0 items-center justify-center rounded-full bg-card text-[0.72em] font-bold tabular-nums ring-1 ring-current",
              linkClass
            )}
          >
            {i + 1}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-semibold">{inline(title)}</span>
              {when && (
                <span className="rounded-full bg-black/[0.05] px-2 py-px text-[0.75em] font-medium text-zinc-600 dark:bg-foreground/10 dark:text-zinc-300">
                  {when}
                </span>
              )}
            </span>
            {detail && (
              <span className="mt-0.5 block text-zinc-600 dark:text-zinc-300">
                {inline(detail)}
              </span>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/*  3. Facts Strip                                                     */
/* ------------------------------------------------------------------ */

function FactsWidget({ body, linkClass }: { body: string; linkClass: string }) {
  const items = parseRows(body).slice(0, 4);
  if (items.length === 0) return null;

  return (
    <div
      className={cn(
        SHELL,
        "grid divide-y divide-black/[0.06] sm:divide-x sm:divide-y-0 dark:divide-border/60",
        items.length === 1 && "grid-cols-1",
        items.length === 2 && "sm:grid-cols-2",
        items.length === 3 && "sm:grid-cols-3",
        items.length >= 4 && "sm:grid-cols-4"
      )}
    >
      {items.map(([value, label], i) => (
        <div key={i} className="px-3.5 py-2.5">
          <p
            className={cn(
              "font-display text-[1.35em] font-bold leading-tight tracking-tight tabular-nums",
              linkClass
            )}
          >
            {value}
          </p>
          {label && (
            <p className="mt-0.5 text-[0.82em] leading-snug text-zinc-600 dark:text-zinc-300">
              {label}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  4. Callout                                                         */
/* ------------------------------------------------------------------ */

const CALLOUT_KINDS = {
  warning: { icon: AlertTriangle, cls: "bg-tint-terra text-acc-terra" },
  tip: { icon: Lightbulb, cls: "bg-tint-green text-acc-green" },
  deadline: { icon: CalendarClock, cls: "bg-tint-blue text-acc-blue" },
} as const;

function CalloutWidget({ body }: { body: string }) {
  const [first, ...rest] = body.split("\n");
  const key = (first ?? "").trim().toLowerCase() as keyof typeof CALLOUT_KINDS;
  const known = key in CALLOUT_KINDS;
  const kind = CALLOUT_KINDS[known ? key : "tip"];
  const text = (known ? rest : [first, ...rest]).join(" ").trim();
  if (!text) return null;
  const Icon = kind.icon;

  return (
    <div className={cn("my-2.5 flex gap-2.5 rounded-2xl px-3.5 py-3", kind.cls)}>
      <Icon className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
      <p className="leading-relaxed text-zinc-800 dark:text-zinc-100">{inline(text)}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  5. German Letter / Message Template                                */
/* ------------------------------------------------------------------ */

function LetterWidget({ body, linkClass }: { body: string; linkClass: string }) {
  const [copied, setCopied] = useState(false);
  const lines = body.split("\n");
  const hasSubject = lines[0]?.toLowerCase().startsWith("subject:");
  const subject = hasSubject ? lines[0].slice(8).trim() : "";
  const messageBody = (hasSubject ? lines.slice(1) : lines).join("\n").trim();

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(messageBody);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }, [messageBody]);

  if (!messageBody) return null;

  const mailtoHref = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageBody)}`;

  return (
    <div className={SHELL}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-3.5 py-2 dark:border-border/80">
        <span className="text-[0.75em] font-semibold text-zinc-500 dark:text-zinc-400">
          {subject || "Draft message"}
        </span>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1 text-[0.78em] font-semibold transition-opacity hover:opacity-75",
              linkClass
            )}
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            {copied ? "Copied" : "Copy"}
          </button>
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-1 text-[0.78em] font-medium text-zinc-500 transition-colors hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            <Mail className="h-3 w-3" />
            Mail
          </a>
        </div>
      </div>
      <pre className="overflow-x-auto px-3.5 py-3">
        <code className="font-mono text-[0.85em] leading-relaxed whitespace-pre-wrap">
          {messageBody}
        </code>
      </pre>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  6. Deadline with .ics calendar download                            */
/* ------------------------------------------------------------------ */

function buildDeadlineIcs(title: string, detail: string, dateHint: string): string {
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(dateHint)
    ? new Date(`${dateHint}T09:00:00Z`)
    : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  const stamp = `${parsedDate.getUTCFullYear()}${pad(parsedDate.getUTCMonth() + 1)}${pad(parsedDate.getUTCDate())}T090000Z`;
  const endStamp = `${parsedDate.getUTCFullYear()}${pad(parsedDate.getUTCMonth() + 1)}${pad(parsedDate.getUTCDate())}T100000Z`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Atlas Munich//Ask//EN",
    "BEGIN:VEVENT",
    `DTSTART:${stamp}`,
    `DTEND:${endStamp}`,
    `SUMMARY:${title.replace(/[\r\n]/g, " ")}`,
    `DESCRIPTION:${detail.replace(/[\r\n]/g, " ")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

function DeadlineWidget({ body, linkClass }: { body: string; linkClass: string }) {
  const [downloaded, setDownloaded] = useState(false);
  const firstRow = parseRows(body)[0];
  if (!firstRow || !firstRow[0]) return null;

  const [title, detail = "", dateHint = ""] = firstRow;

  const handleDownload = () => {
    const ics = buildDeadlineIcs(title, detail, dateHint);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "atlas-munich-deadline.ics";
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div className={cn(SHELL, "flex flex-wrap items-center justify-between gap-3 px-3.5 py-3")}>
      <div className="flex min-w-0 items-start gap-2.5">
        <CalendarClock className={cn("mt-0.5 h-4 w-4 flex-shrink-0", linkClass)} />
        <div className="min-w-0">
          <p className="font-semibold leading-snug">{inline(title)}</p>
          {detail && (
            <p className="mt-0.5 text-[0.85em] text-zinc-600 dark:text-zinc-300">
              {inline(detail)}
            </p>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={handleDownload}
        className={cn(
          "inline-flex flex-shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-border px-3 py-1 text-[0.78em] font-semibold transition-colors hover:bg-muted",
          linkClass
        )}
      >
        {downloaded ? <Check className="h-3 w-3" /> : <Download className="h-3 w-3" />}
        {downloaded ? "Saved .ics" : "Add to calendar"}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  7. Interactive Munich Monthly Cost Calculator                      */
/* ------------------------------------------------------------------ */

function CostWidget({ body, linkClass }: { body: string; linkClass: string }) {
  const firstRow = parseRows(body)[0] ?? [];
  const initRent = Number.parseInt(firstRow[0] ?? "", 10);
  const initFood = Number.parseInt(firstRow[1] ?? "", 10);

  const [rent, setRent] = useState(Number.isFinite(initRent) && initRent >= 300 ? initRent : 680);
  const [food, setFood] = useState(Number.isFinite(initFood) && initFood >= 120 ? initFood : 220);
  const [insurance, setInsurance] = useState(true);
  const [ticket, setTicket] = useState(true);

  const total = rent + food + (insurance ? 135 : 0) + (ticket ? 38 : 0);

  return (
    <div className={cn(SHELL, "p-3.5")}>
      <div className="flex items-baseline justify-between border-b border-black/[0.06] pb-2.5 dark:border-border/70">
        <span className="text-[0.78em] font-semibold text-zinc-500 dark:text-zinc-400">
          Estimated monthly budget
        </span>
        <span className={cn("font-display text-[1.45em] font-bold tabular-nums", linkClass)}>
          €{total.toLocaleString()}
        </span>
      </div>
      <div className="mt-3 space-y-3 text-[0.85em]">
        <label className="block">
          <span className="flex justify-between font-medium">
            <span>Warm rent (Warmmiete)</span>
            <span className="font-mono tabular-nums font-semibold">€{rent}</span>
          </span>
          <input
            type="range"
            min={350}
            max={1300}
            step={10}
            value={rent}
            onChange={(e) => setRent(Number(e.target.value))}
            className="mt-1.5 w-full cursor-pointer accent-current"
          />
        </label>
        <label className="block">
          <span className="flex justify-between font-medium">
            <span>Groceries &amp; Mensa</span>
            <span className="font-mono tabular-nums font-semibold">€{food}</span>
          </span>
          <input
            type="range"
            min={140}
            max={450}
            step={10}
            value={food}
            onChange={(e) => setFood(Number(e.target.value))}
            className="mt-1.5 w-full cursor-pointer accent-current"
          />
        </label>
        <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-black/[0.06] pt-2.5 dark:border-border/70">
          <label className="flex cursor-pointer items-center gap-2 font-medium">
            <input
              type="checkbox"
              checked={insurance}
              onChange={(e) => setInsurance(e.target.checked)}
              className="h-4 w-4 rounded accent-current"
            />
            <span>Student GKV (~€135)</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 font-medium">
            <input
              type="checkbox"
              checked={ticket}
              onChange={(e) => setTicket(e.target.checked)}
              className="h-4 w-4 rounded accent-current"
            />
            <span>Student ticket (~€38)</span>
          </label>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Dispatcher                                                         */
/* ------------------------------------------------------------------ */

export function ChatWidget({
  lang,
  body,
  linkClass,
}: {
  lang: WidgetLang;
  body: string;
  linkClass: string;
}) {
  switch (lang.toLowerCase()) {
    case "checklist":
      return <ChecklistWidget body={body} linkClass={linkClass} />;
    case "steps":
      return <StepsWidget body={body} linkClass={linkClass} />;
    case "facts":
      return <FactsWidget body={body} linkClass={linkClass} />;
    case "callout":
      return <CalloutWidget body={body} />;
    case "letter":
      return <LetterWidget body={body} linkClass={linkClass} />;
    case "deadline":
      return <DeadlineWidget body={body} linkClass={linkClass} />;
    case "cost":
      return <CostWidget body={body} linkClass={linkClass} />;
    default:
      return null;
  }
}
