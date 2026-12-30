"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type ComponentProps,
  type TouchEvent,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Folder,
  FolderCheck,
  List,
  TriangleAlert,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { GuideDossier } from "@/components/shared/GuideDossier";
import { buttonVariants } from "@/components/ui/button";
import { readTicks, writeTicks } from "@/lib/checklist";
import { cn } from "@/lib/utils";
import type { GuideMode } from "./plans";

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}

type Step = {
  id: string;
  label: string;
  title: string;
  urgentAnswer?: string;
  anchors: string[];
  intro: ReactNode;
  details: ReactNode;
  detailsFirst?: boolean;
  more?: string;
  confirmation?: string;
  checklist?: ComponentProps<typeof GuideDossier>;
};

interface Props {
  slug: string;
  mode: GuideMode;
  steps: Step[];
  priority?: string;
}

/** All panels are in the server HTML. Only hide inactive panels once the
 * browser has read the fragment. Print and no-JS readers get the full guide. */
export function GuideNavigator({ slug, mode, steps, priority }: Props) {
  const t = useTranslations("guidePage.journey");
  const tm = useTranslations("mobile");
  const route = mode === "route";
  const directory = mode === "directory";
  const progressKey = `${slug}-steps`;
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => null
  );
  const selected = steps.findIndex((step) => step.id === hash || step.anchors.includes(hash ?? ""));
  const current = directory ? selected : Math.max(0, selected);
  const [checked, setChecked] = useState(() =>
    readTicks(
      progressKey,
      steps.map((step) => step.id)
    )
  );
  const [packed, setPacked] = useState(false);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  const swipeOrigin = useRef<{ x: number; y: number } | null>(null);
  const done = (step: Step) =>
    hash !== null && (step.checklist && !step.confirmation ? packed : checked.has(step.id));

  function toggle(id: string) {
    const next = new Set(checked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setChecked(next);
    writeTicks(progressKey, next);
  }

  function jumpToStep(index: number) {
    const target = steps[index];
    if (!target) return;
    window.location.hash = target.id;
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    if (directory || showAllMobile || steps.length < 2 || event.touches.length !== 1) return;
    swipeOrigin.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = swipeOrigin.current;
    swipeOrigin.current = null;
    if (!start || directory || showAllMobile || steps.length < 2) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0 && current + 1 < steps.length) jumpToStep(current + 1);
    else if (dx > 0 && current > 0) jumpToStep(current - 1);
  }

  useLayoutEffect(() => {
    if (!hash || (selected < 0 && hash !== "topics")) return;
    if (menu.current) menu.current.open = false;
    const target = document.getElementById(hash);
    target?.focus({ preventScroll: true });
    if (selected >= 0 && steps[selected].id !== hash) {
      target?.scrollIntoView({ block: "start", behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [selected, hash, steps]);

  const links = steps.map((step, index) =>
    directory && priority === step.id ? null : (
      <li key={step.id} className={cn("min-w-0", route && "flex-1")}>
        <a
          href={`#${step.id}`}
          aria-current={current === index ? (route ? "step" : "location") : undefined}
          onClick={() => {
            if (menu.current) menu.current.open = false;
          }}
          className={cn(
            "group flex min-h-11 min-w-0 items-center gap-2 rounded-lg text-sm font-semibold leading-tight hyphens-auto [overflow-wrap:anywhere] sm:text-base",
            route
              ? "flex-col px-0.5 text-center hover:text-zellige max-sm:text-[0.8125rem]"
              : directory
                ? "justify-between gap-5 py-4 text-base hover:text-zellige sm:text-lg"
                : "h-full justify-center px-2 py-2 text-center hover:bg-card",
            current === index
              ? route
                ? "text-[var(--building)]"
                : "bg-card text-[var(--building)] shadow-sm"
              : "text-zinc-800",
            priority === step.id && current !== index && "bg-tint-saffron"
          )}
        >
          {route && (
            <span
              className={cn(
                "grid size-10 shrink-0 place-items-center rounded-full border-2 text-base font-bold group-hover:border-zellige",
                current === index
                  ? "border-[var(--building)] bg-[var(--building)] text-white"
                  : done(step)
                    ? "border-[var(--building)] bg-[var(--building-tint)] text-[var(--building)]"
                    : "border-border bg-ground"
              )}
            >
              {done(step) ? (
                <>
                  <Check size={20} aria-hidden />
                  <span className="sr-only">{t("done")}</span>
                </>
              ) : (
                index + 1
              )}
            </span>
          )}
          {priority === step.id && (
            <TriangleAlert className="hidden size-4 shrink-0 sm:block" aria-hidden />
          )}
          {directory ? step.title : step.label}
          {!route &&
            step.checklist &&
            (done(step) ? (
              <FolderCheck className="size-4 shrink-0 text-acc-green" aria-label={t("ready")} />
            ) : (
              <Folder className="size-4 shrink-0" aria-label={t("papers")} />
            ))}
          {directory && <ArrowRight className="ml-auto size-5 shrink-0 text-zellige" aria-hidden />}
        </a>
      </li>
    )
  );
  const urgent = steps.find((step) => step.id === priority);
  const long = steps.length > 4;
  const stackTopics =
    steps.length === 3 &&
    steps.some(({ label }) => label.split(/\s+/).some((word) => word.length > 10));
  const useMobileCards = !directory && steps.length > 1;

  return (
    <div id="topics" tabIndex={-1} className="scroll-mt-28 focus-visible:ring-0">
      {/* 4B on mobile: Step Progress Bars + Card/All-Steps switcher */}
      {useMobileCards && (
        <div className="mb-3 space-y-2 md:hidden print:hidden">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold tabular-nums text-[var(--building)]">
              {tm("stepProgress", { current: current + 1, total: steps.length })}
              {steps[current] ? ` · ${steps[current].label}` : ""}
            </span>
            <button
              type="button"
              onClick={() => setShowAllMobile((v) => !v)}
              className="inline-flex min-h-9 items-center rounded-full border border-border bg-card px-3 text-xs font-semibold text-zinc-700"
            >
              {showAllMobile ? tm("cardView") : tm("allSteps")}
            </button>
          </div>
          {!showAllMobile && (
            <div
              className="grid gap-1.5"
              style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
              role="tablist"
              aria-label={t(route ? "steps" : "all")}
            >
              {steps.map((step, index) => (
                <a
                  key={step.id}
                  href={`#${step.id}`}
                  aria-label={`${index + 1}. ${step.label}`}
                  aria-current={index === current ? "step" : undefined}
                  className="flex min-h-6 items-center"
                >
                  <span
                    className={cn(
                      "block h-1.5 w-full rounded-full transition-colors",
                      index <= current ? "bg-[var(--building)]" : "bg-border"
                    )}
                  />
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      <nav
        aria-label={t(route ? "steps" : "all")}
        className={cn("mb-5 print:hidden", useMobileCards && "hidden md:block")}
      >
        {directory && urgent && selected !== steps.indexOf(urgent) && (
          <a
            className="mb-3 flex min-h-11 items-center justify-between gap-4 rounded-xl bg-tint-saffron px-4 py-2 font-semibold hover:underline"
            href={`#${urgent.id}`}
          >
            <span>
              {urgent.title}
              {urgent.urgentAnswer && (
                <span className="mt-1 block font-normal">{urgent.urgentAnswer}</span>
              )}
            </span>
            <ArrowRight size={18} className="shrink-0" aria-hidden />
          </a>
        )}
        {directory ? (
          current < 0 || hash === null ? (
            <>
              <h2 className="display-section mb-4">{t("question")}</h2>
              <ul className="divide-y divide-border border-y border-border">{links}</ul>
            </>
          ) : (
            <a
              href="#topics"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
            >
              <ArrowLeft size={18} aria-hidden />
              {t("all")}
            </a>
          )
        ) : route ? (
          <>
            {long && (
              <details ref={menu} className="rounded-xl bg-[var(--building-tint)] p-2 md:hidden">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 px-2 font-semibold text-[var(--building)]">
                  <List className="size-5 shrink-0" aria-hidden />
                  <span className="tabular-nums">
                    {current + 1}/{steps.length}
                  </span>
                  {steps[current].label}
                  <ChevronDown className="ml-auto size-4 shrink-0" aria-hidden />
                </summary>
                <ol className="mt-2 grid gap-1 [&_a]:flex-row [&_a]:gap-3 [&_a]:text-left [&_a]:text-base [&_span]:size-8">
                  {links}
                </ol>
              </details>
            )}
            <ol
              className={cn(
                "relative isolate flex before:absolute before:top-[1.125rem] before:-z-10 before:h-[3px] before:bg-border before:inset-x-[var(--inset)]",
                long && "hidden md:flex"
              )}
              style={{ "--inset": `${50 / steps.length}%` } as React.CSSProperties}
            >
              {links}
            </ol>
          </>
        ) : (
          <ul
            className={cn(
              "grid gap-1 rounded-xl bg-[var(--building-tint)] p-1",
              steps.length === 3 ? "grid-cols-3" : "grid-cols-2",
              stackTopics && "max-[479px]:grid-cols-1",
              steps.length === 4 && "sm:grid-cols-4"
            )}
          >
            {links}
          </ul>
        )}
      </nav>

      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={cn(showAllMobile && "max-md:space-y-4")}
      >
        {steps.map((step, index) => (
          <section
            key={step.id}
            id={step.id}
            tabIndex={-1}
            aria-labelledby={`heading-${step.id}`}
            className={cn(
              "scroll-mt-[30rem] border-y border-border py-6 focus-visible:ring-0 print:block",
              useMobileCards &&
                "max-md:rounded-2xl max-md:border max-md:bg-card max-md:p-4 max-md:shadow-[0_6px_20px_-14px_rgb(17_36_69/18%)]",
              hash !== null && index !== current && (showAllMobile ? "md:hidden" : "hidden")
            )}
          >
            {step.intro}
            {step.detailsFirst && step.details}
            {step.checklist && <GuideDossier {...step.checklist} onReadyChange={setPacked} />}
            {!step.more && !step.detailsFirst && step.details}
            {route && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 print:hidden">
                {step.confirmation && hash !== null && (
                  <label className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold">
                    <input
                      type="checkbox"
                      className="size-5 shrink-0 accent-zellige"
                      checked={done(step)}
                      onChange={() => toggle(step.id)}
                    />
                    {step.confirmation}
                  </label>
                )}
                <div className="flex w-full items-center gap-2 md:w-auto">
                  {steps[index - 1] && !showAllMobile && (
                    <a
                      href={`#${steps[index - 1].id}`}
                      className={buttonVariants({
                        variant: "outline",
                        className: "min-h-12 md:hidden",
                      })}
                    >
                      <ArrowLeft size={16} aria-hidden />
                      {tm("previousStep")}
                    </a>
                  )}
                  {steps[index + 1] && (
                    <a
                      href={`#${steps[index + 1].id}`}
                      className={buttonVariants({
                        variant: index === 0 ? "default" : "secondary",
                        className:
                          "min-h-12 max-w-full flex-1 text-center md:min-h-11 md:flex-none",
                      })}
                    >
                      {t("next", { step: steps[index + 1].label })}{" "}
                      <ArrowRight size={18} aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            )}
            {!route && !directory && !showAllMobile && steps.length > 1 && (
              <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 md:hidden print:hidden">
                {steps[index - 1] && (
                  <a
                    href={`#${steps[index - 1].id}`}
                    className={buttonVariants({ variant: "outline", className: "min-h-12" })}
                  >
                    <ArrowLeft size={16} aria-hidden />
                    {tm("previousStep")}
                  </a>
                )}
                {steps[index + 1] && (
                  <a
                    href={`#${steps[index + 1].id}`}
                    className={buttonVariants({ className: "min-h-12 flex-1 justify-center" })}
                  >
                    {t("next", { step: steps[index + 1].label })}
                    <ArrowRight size={18} aria-hidden />
                  </a>
                )}
              </div>
            )}
            {step.more && (
              <details className="group mt-3 print:[&::details-content]:[content-visibility:visible]">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold text-zellige hover:underline print:hidden">
                  {step.more}
                  <ChevronDown className="size-4 shrink-0 group-open:rotate-180" aria-hidden />
                </summary>
                {step.details}
              </details>
            )}
            {directory && (
              <a
                href="#topics"
                className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline print:hidden"
              >
                <ArrowLeft size={18} aria-hidden />
                {t("all")}
              </a>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
