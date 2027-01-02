"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUp, HelpCircle } from "lucide-react";
import { BookOpenIcon, MapTrifoldIcon, ListIcon } from "@phosphor-icons/react/dist/ssr";

import { getChatbotForPath } from "@/chatbot/types";
import { LanguageSwitcher } from "@/components/shared";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";
import { MobileQuickAsk } from "./MobileQuickAsk";

const tabs = [
  ["home", "/", "logo"],
  ["guides", "/guides", BookOpenIcon],
  ["map", "/map", MapTrifoldIcon],
  ["faq", "/faq", "faq"],
] as const;

const tabClass =
  "flex min-h-11 min-w-0 flex-col items-center justify-center gap-0.5 rounded-full py-1 text-[11px] leading-tight font-semibold transition-colors duration-150";

export function MenuButton({ locale, tab = false }: { locale: Locale; tab?: boolean }) {
  const t = useTranslations("nav");
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => dialog.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-label={t("moreTitle")}
        aria-expanded={open}
        className={
          tab
            ? tabClass
            : "chat-menu grid size-10 place-items-center rounded-full hover:bg-muted md:hidden"
        }
      >
        <ListIcon size={21} aria-hidden="true" />
        {tab && t("moreTitle")}
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label={t("moreTitle")}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-ground text-base font-normal text-foreground open:flex"
      >
        {open && <MobileMenu onClose={() => dialog.current?.close()} locale={locale} />}
      </dialog>
    </>
  );
}

export function MobileNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const tm = useTranslations("mobile");
  const [askOpen, setAskOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  // Full-screen chats and the Ask landing own the bottom composer directly.
  const isChatRoute = pathname === "/chat" || pathname.split("/").includes("chat");

  useEffect(() => {
    if (isChatRoute) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastY = window.scrollY;
    const onScroll = () => {
      if (reduced.matches) return;
      const y = window.scrollY;
      if (y > 72 && y > lastY + 12) setCompact(true);
      else if (y < lastY - 12 || y < 24) setCompact(false);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isChatRoute]);

  if (isChatRoute) return null;

  return (
    <>
      {askOpen && (
        <MobileQuickAsk
          locale={locale}
          initialBot={getChatbotForPath(pathname)}
          onClose={() => setAskOpen(false)}
        />
      )}

      {/* 1D: Floating solid warm-paper thumb dock (no blur over WebGL/maps, no top bar needed) */}
      <nav
        aria-label={t("moreTitle")}
        data-compact={compact ? "" : undefined}
        className={cn(
          "fixed inset-x-3 bottom-[calc(0.6rem+env(safe-area-inset-bottom,0px))] z-[60] mx-auto max-w-md rounded-[1.625rem] border border-foreground/12 bg-card p-1.5 transition-transform duration-200 ease-out md:hidden",
          "shadow-[0_12px_28px_-12px_rgb(17_36_69/26%),0_2px_6px_rgb(17_36_69/6%)]",
          askOpen && "pointer-events-none translate-y-6 opacity-0"
        )}
      >
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAskOpen(true)}
            className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-border bg-ground py-1 pl-1.5 pr-1.5 text-left text-sm font-medium text-zinc-600 transition-colors active:border-zellige"
          >
            <span className="relative block size-8 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-zellige/25">
              <Image src="/zellija.webp" alt="" fill sizes="32px" className="object-cover" />
            </span>
            <span className="min-w-0 flex-1 truncate">{tm("askPlaceholder")}</span>
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full bg-zellige text-white"
            >
              <ArrowUp className="size-4" />
            </span>
          </button>
          <LanguageSwitcher
            currentLocale={locale}
            openUpward
            className="shrink-0 [&>button]:h-11 [&>button]:border [&>button]:border-border [&>button]:bg-ground [&>button]:px-2.5 [&>button]:text-xs"
          />
        </div>

        <div
          className={cn(
            "grid grid-cols-4 gap-0.5 text-zinc-600 transition-all duration-150",
            compact ? "mt-0.5" : "mt-1"
          )}
        >
          {tabs.map(([key, href, Icon]) => {
            const current =
              href === "/"
                ? pathname === "/"
                : pathname === href ||
                  pathname.startsWith(href + "/") ||
                  (href === "/faq" && pathname === "/about");
            return (
              <Link
                key={key}
                href={href}
                aria-current={current ? "page" : undefined}
                className={cn(tabClass, current && "bg-zellige-soft text-zellige")}
              >
                {Icon === "logo" ? (
                  <Image
                    src="/logo.png"
                    width={24}
                    height={24}
                    unoptimized
                    alt=""
                    className={cn(
                      "size-[22px] rounded-full object-cover",
                      current && "ring-2 ring-zellige/70"
                    )}
                  />
                ) : Icon === "faq" ? (
                  <HelpCircle
                    className="size-[19px]"
                    strokeWidth={current ? 2.4 : 1.9}
                    aria-hidden="true"
                  />
                ) : (
                  <Icon size={20} weight={current ? "fill" : "regular"} aria-hidden="true" />
                )}
                <span
                  className={cn(
                    "transition-all duration-150",
                    compact && "max-h-0 overflow-hidden opacity-0"
                  )}
                >
                  {t(key)}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
