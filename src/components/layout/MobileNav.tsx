"use client";

import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { BookOpenIcon, HouseIcon, MapTrifoldIcon, ListIcon } from "@phosphor-icons/react/dist/ssr";
import { AtlasSun } from "@/components/shared/AtlasSun";
import { MobileMenu } from "./MobileMenu";
import type { Locale } from "@/i18n";
import { cn } from "@/lib/utils";

const tabs = [
  ["home", "/", HouseIcon],
  ["guides", "/guides", BookOpenIcon],
  ["ask", "/chat", null],
  ["map", "/map", MapTrifoldIcon],
] as const;

const tabClass =
  "flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-full text-xs max-[359px]:text-[10.5px] leading-tight font-semibold";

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
        className={tab ? tabClass : "chat-menu grid size-11 place-items-center md:hidden"}
      >
        <ListIcon size={22} aria-hidden="true" />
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

  // Full-screen chats use this space for the composer.
  if (pathname !== "/chat" && pathname.split("/").includes("chat")) return null;

  return (
    <nav
      key={pathname}
      className={cn(
        "floating-bar fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] z-[60] mx-auto grid max-w-md grid-cols-5 p-1 text-zinc-600 md:hidden",
        pathname === "/chat" && "ask-tabs"
      )}
    >
      {tabs.map(([key, href, Icon]) => {
        const current = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={key}
            href={href}
            aria-current={current ? "page" : undefined}
            className={cn(tabClass, current && "bg-zellige-soft text-zellige")}
          >
            {Icon ? (
              <Icon size={22} weight={current ? "fill" : "regular"} aria-hidden="true" />
            ) : (
              <AtlasSun size={22} />
            )}
            {t(key)}
          </Link>
        );
      })}
      <MenuButton locale={locale} tab />
    </nav>
  );
}
