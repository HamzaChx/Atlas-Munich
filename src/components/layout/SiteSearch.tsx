"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import type { Icon as AppIcon } from "@phosphor-icons/react";
import {
  BookOpenIcon,
  QuestionIcon,
  MapPinIcon,
  MagnifyingGlassIcon,
  XIcon,
} from "@phosphor-icons/react/dist/ssr";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface SearchResults {
  guides: { slug: string; title: string; summary: string; href: string }[];
  places: { slug: string; name: string; category: string; district?: string }[];
  faqs: { id: string; question: string }[];
}

const EMPTY_RESULTS: SearchResults = { guides: [], places: [], faqs: [] };

const ROW =
  "flex min-h-14 flex-col justify-center gap-0.5 rounded-xl px-3 py-2 text-zinc-800 transition-colors hover:bg-muted active:bg-muted";

function ResultGroup({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: AppIcon;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4 first:mt-1">
      <div className="flex items-center gap-2 px-3 pb-1 text-sm font-semibold text-zinc-600">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        {label}
      </div>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

export function SiteSearch() {
  const t = useTranslations("nav");
  const dialog = React.useRef<HTMLDialogElement>(null);
  const [session, setSession] = React.useState(0);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={t("search")}
        onClick={() => dialog.current?.showModal()}
        className="grid size-10 place-items-center rounded-full hover:bg-muted max-[359px]:size-8"
      >
        <MagnifyingGlassIcon size={19} className="shrink-0 text-foreground" aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        onClose={() => setSession((n) => n + 1)}
        aria-label={t("search")}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-card text-foreground backdrop:bg-[#101e38]/35 open:flex sm:mx-auto sm:mt-[12dvh] sm:h-fit sm:max-h-[76dvh] sm:max-w-xl sm:rounded-2xl sm:shadow-xl"
      >
        <SearchPanel key={session} onClose={() => dialog.current?.close()} />
      </dialog>
    </>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const locale = useLocale();
  const home = useTranslations("home");
  const t = useTranslations("nav");
  const common = useTranslations("common");
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<SearchResults>(EMPTY_RESULTS);
  const [loading, setLoading] = React.useState(false);
  const list = React.useRef<HTMLDivElement>(null);
  const trimmed = query.trim();
  const hasQuery = trimmed.length >= 2;

  // Debounced fetch against the server-side index.
  React.useEffect(() => {
    if (!hasQuery) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(trimmed)}&locale=${locale}`, {
        signal: controller.signal,
      })
        .then((res) => {
          if (!res.ok) throw new Error(`Search failed: ${res.status}`);
          return res.json();
        })
        .then((data: SearchResults) => {
          setResults(data);
          setLoading(false);
        })
        .catch((err: unknown) => {
          // Superseded by a newer keystroke, whose own request owns the state.
          if (err instanceof DOMException && err.name === "AbortError") return;
          setResults(EMPTY_RESULTS);
          setLoading(false);
        });
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [trimmed, hasQuery, locale]);

  const hasResults = results.guides.length + results.places.length + results.faqs.length > 0;

  return (
    <>
      <div
        className="flex shrink-0 items-center gap-2 px-3 pb-2"
        style={{ paddingTop: "max(1rem, calc(env(safe-area-inset-top, 0) + 0.75rem))" }}
      >
        <div className="relative flex-1">
          <MagnifyingGlassIcon
            className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            aria-label={t("searchPlaceholder")}
            type="search"
            inputMode="search"
            maxLength={200}
            onKeyDown={(event) => {
              if (event.key === "Escape" && !event.nativeEvent.isComposing) {
                event.preventDefault();
                onClose();
              }
              if (
                hasQuery &&
                !loading &&
                hasResults &&
                event.key === "Enter" &&
                !event.nativeEvent.isComposing
              ) {
                list.current?.querySelector("a")?.click();
              }
            }}
            enterKeyHint="search"
            value={query}
            onChange={(event) => {
              const next = event.target.value;
              if (trimmed !== next.trim()) setLoading(next.trim().length >= 2);
              setQuery(next);
            }}
            placeholder={t("searchPlaceholder")}
            className="atlas-search pl-11"
          />
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("closeSearch")}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-500 outline-none transition-colors hover:bg-muted active:bg-muted focus-visible:ring-2 focus-visible:ring-zellige/50"
        >
          <XIcon className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div
        ref={list}
        className="min-h-0 overflow-y-auto overscroll-contain px-3 pt-1 safe-area-bottom"
      >
        {!hasQuery && (
          <ResultGroup label={home("popular")} icon={BookOpenIcon}>
            <Link href="/guides/first-30-days-munich" className={ROW} onClick={onClose}>
              {home("firstMonth")}
            </Link>
            <Link href="/guides/anmeldung-city-registration" className={ROW} onClick={onClose}>
              Anmeldung
            </Link>
            <Link href="/guides/find-apartment-munich" className={ROW} onClick={onClose}>
              {home("topics.housing")}
            </Link>
          </ResultGroup>
        )}
        {hasQuery && !loading && !hasResults && (
          <p className="px-2 pt-8 text-center text-sm text-zinc-500">
            {t("noResultsFor", { query: trimmed })}
          </p>
        )}

        {hasQuery && loading && (
          <p className="px-2 pt-8 text-center text-sm text-zinc-400">{common("loading")}</p>
        )}

        {hasQuery && !loading && results.guides.length > 0 && (
          <ResultGroup label={t("guides")} icon={BookOpenIcon}>
            {results.guides.map((guide) => (
              <Link key={guide.slug} href={guide.href} onClick={onClose} className={ROW}>
                <span className="line-clamp-1 text-[15px] font-semibold">{guide.title}</span>
                <span className="line-clamp-1 text-sm text-zinc-500">{guide.summary}</span>
              </Link>
            ))}
          </ResultGroup>
        )}

        {hasQuery && !loading && results.places.length > 0 && (
          <ResultGroup label={t("places")} icon={MapPinIcon}>
            {results.places.map((place) => (
              <Link
                key={place.slug}
                href={`/map?category=${place.category}&q=${encodeURIComponent(place.name)}`}
                onClick={onClose}
                className={ROW}
              >
                <span className="line-clamp-1 text-[15px] font-semibold">{place.name}</span>
                {place.district && (
                  <span className="line-clamp-1 text-sm text-zinc-500">{place.district}</span>
                )}
              </Link>
            ))}
          </ResultGroup>
        )}

        {hasQuery && !loading && results.faqs.length > 0 && (
          <ResultGroup label={t("faq")} icon={QuestionIcon}>
            {results.faqs.map((faq) => (
              <Link key={faq.id} href={`/faq#${faq.id}`} onClick={onClose} className={ROW}>
                <span className="line-clamp-2 text-[15px] font-semibold">{faq.question}</span>
              </Link>
            ))}
          </ResultGroup>
        )}

        <Link
          href="/chat"
          onClick={onClose}
          className={cn(
            "mb-6 flex w-full items-center gap-3.5 rounded-2xl bg-zellige-soft px-4 py-4 text-left transition-transform active:scale-[0.99]",
            hasQuery ? "mt-5" : "mt-2"
          )}
        >
          <span className="min-w-0">
            <span className="block text-[15px] font-semibold text-zellige">{t("askAtlasAi")}</span>
            <span className="block text-[13px] text-zinc-600">{t("askAtlasAiDesc")}</span>
          </span>
        </Link>
      </div>
    </>
  );
}
