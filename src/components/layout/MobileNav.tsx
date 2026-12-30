"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUp, HelpCircle } from "lucide-react";
import { BookOpenIcon, HouseIcon, MapTrifoldIcon, ListIcon } from "@phosphor-icons/react/dist/ssr";

import { getChatbotForPath } from "@/chatbot/types";
import { AtlasSun } from "@/components/shared/AtlasSun";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";
import { MobileQuickAsk } from "./MobileQuickAsk";

const tabs = [
  ["home", "/", HouseIcon],
  ["guides", "/guides", BookOpenIcon],
  ["map", "/map", MapTrifoldIcon],
  ["faq", "/faq", null],
] as const;

const tabClass =
  "flex min-h-11 min-w-0 flex-col items-center justify-center gap-0.5 rounded-full py-1 text-[11px] leading-tight font-semibold transition-all duration-200";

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

      {/* 1D: Bottom Inline Composer Bar + 4 Quick-Hop Pills in the thumb zone */}
      <nav
        aria-label={t("moreTitle")}
        data-compact={compact ? "" : undefined}
        className={cn(
          "fixed inset-x-3 bottom-[calc(0.6rem+env(safe-area-inset-bottom,0px))] z-[60] mx-auto max-w-md rounded-[1.625rem] border border-foreground/10 bg-card/95 p-1.5 backdrop-blur-md transition-all duration-200 ease-out md:hidden",
          "shadow-[0_12px_32px_-12px_rgb(17_36_69/26%),0_1px_0_rgb(255_255_255/85%)_inset]",
          askOpen && "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <button
          type="button"
          onClick={() => setAskOpen(true)}
          className="flex min-h-11 w-full items-center gap-2.5 rounded-full border border-border bg-ground px-3 py-1.5 text-left text-sm font-medium text-zinc-600 transition-colors active:border-zellige"
        >
          <AtlasSun size={19} />
          <span className="min-w-0 flex-1 truncate">{tm("askPlaceholder")}</span>
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-zellige text-white"
          >
            <ArrowUp className="size-4" />
          </span>
        </button>

        <div
          className={cn(
            "grid grid-cols-4 gap-0.5 text-zinc-600 transition-all duration-200",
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
                {Icon ? (
                  <Icon size={20} weight={current ? "fill" : "regular"} aria-hidden="true" />
                ) : (
                  <HelpCircle
                    className="size-[19px]"
                    strokeWidth={current ? 2.4 : 1.9}
                    aria-hidden="true"
                  />
                )}
                <span
                  className={cn(
                    "transition-all duration-200",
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
