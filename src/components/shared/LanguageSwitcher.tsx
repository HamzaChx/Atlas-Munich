"use client";

import * as React from "react";
import { useTransition } from "react";
import { cn } from "@/lib/utils";
import { usePathname, useRouter } from "@/i18n/navigation";
import { type Locale } from "@/i18n";
import { CheckIcon, CaretDownIcon } from "@phosphor-icons/react/dist/ssr";
import { useTranslations } from "next-intl";
import { track } from "@vercel/analytics";

const languages: { code: Locale; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
];

interface LanguageSwitcherProps {
  currentLocale: Locale;
  className?: string;
  variant?: "dropdown" | "inline";
  openUpward?: boolean;
}

export function LanguageSwitcher({
  currentLocale,
  className,
  variant = "dropdown",
  openUpward = false,
}: LanguageSwitcherProps) {
  const router = useRouter();
  /* The locale-aware pathname: locale prefix stripped, so it can be re-added
     for whichever language is picked. */
  const pathname = usePathname();
  const common = useTranslations("common");
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const currentLanguage = languages.find((l) => l.code === currentLocale) || languages[0];

  /* Switching language is a navigation now, not a cookie write plus a refresh:
     each locale has its own URL, so the reader stays on the page they were on
     and can share the link with the language intact. */
  const handleLanguageChange = (locale: Locale) => {
    if (locale === currentLocale) {
      setIsOpen(false);
      return;
    }

    track("language_switch", { from: currentLocale, to: locale });
    setIsOpen(false);
    startTransition(() => {
      router.replace(pathname + window.location.search + window.location.hash, { locale });
    });
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close dropdown on escape key
  React.useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  if (variant === "inline") {
    return (
      <div
        className={cn("flex items-center gap-1.5", className)}
        role="group"
        aria-label={common("language")}
      >
        {languages.map((language) => {
          const isSelected = language.code === currentLocale;
          return (
            <button
              key={language.code}
              onClick={() => handleLanguageChange(language.code)}
              disabled={isPending}
              aria-pressed={isSelected}
              className={cn(
                "min-h-11 flex-1 rounded-xl px-3 text-sm font-semibold transition-colors duration-200",
                isSelected
                  ? "bg-zellige-soft text-zellige"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200",
                isPending && "opacity-50"
              )}
            >
              {language.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={dropdownRef} className={cn("relative", className)}>
      {/* Trigger Button - Shows current language code */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isPending}
        className={cn(
          "flex h-11 items-center gap-1.5 rounded-full px-2 text-sm font-semibold uppercase hover:bg-muted",
          isOpen && "bg-zellige-soft text-zellige",
          isPending && "opacity-50 cursor-not-allowed"
        )}
        aria-label={common("language")}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        {isPending ? (
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent" />
        ) : (
          <>
            {currentLanguage.code}
            <CaretDownIcon size={14} aria-hidden="true" />
          </>
        )}
      </button>

      {/* Dropdown Menu */}
      <div
        className={cn(
          "z-50 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-lg shadow-zinc-200/50 transition-all duration-150",
          openUpward
            ? "absolute bottom-full right-0 mb-2 min-w-[152px]"
            : "fixed left-3 right-3 top-(--header-h) sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:min-w-[160px]",
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : cn(
                "pointer-events-none invisible opacity-0",
                openUpward ? "translate-y-2" : "-translate-y-2"
              )
        )}
        role="listbox"
        aria-label={common("language")}
      >
        <div className="p-1">
          {languages.map((language) => {
            const isSelected = language.code === currentLocale;
            return (
              <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code)}
                disabled={isPending}
                role="option"
                aria-selected={isSelected}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150",
                  isSelected
                    ? "bg-zellige-soft text-zellige"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                )}
              >
                <span className="w-7 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  {language.code}
                </span>
                <span className="flex-1 text-left">{language.label}</span>
                {isSelected && <CheckIcon className="h-4 w-4 text-zellige" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
