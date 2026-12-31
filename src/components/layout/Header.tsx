"use client";

import { Brand } from "./Brand";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { InfoIcon } from "@phosphor-icons/react/dist/ssr";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/shared";
import type { Locale } from "@/i18n";
import { MenuButton } from "./MobileNav";

const pages = [
  ["home", "/"],
  ["guides", "/guides"],
  ["map", "/map"],
] as const;

const residentPages = [
  ["This Week", "/this-week"],
  ["Plans", "/plans"],
] as const;

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const inChat = pathname.split("/").includes("chat");

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-[calc(0.5rem+env(safe-area-inset-top,0px))] sm:px-7 md:pt-[calc(1rem+env(safe-area-inset-top,0px))] lg:px-12">
      <div className="floating-bar mx-auto flex h-14 max-w-[1224px] items-center justify-between gap-1 pl-3 pr-1.5 md:h-16 md:pl-5 md:pr-2">
        <Brand />
        <nav className="hidden items-center md:flex lg:gap-1">
          {pages.map(([key, href]) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={key}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-2 text-sm font-semibold transition-colors lg:px-3 xl:px-4 lg:text-base",
                  key === "home" && "max-lg:hidden",
                  active ? "bg-zellige-soft text-zellige" : "text-zinc-700 hover:bg-muted"
                )}
              >
                {t(key)}
              </Link>
            );
          })}
          {residentPages.map(([label, href]) => {
            const active = locale === "en" && pathname === href;
            return (
              <Link
                key={href}
                href={href}
                locale={locale === "en" ? undefined : "en"}
                hrefLang="en"
                aria-current={active ? "page" : undefined}
                className={cn(
                  "hidden min-h-11 items-center whitespace-nowrap rounded-full px-3 text-base font-semibold transition-colors lg:inline-flex xl:px-4",
                  active ? "bg-zellige-soft text-zellige" : "text-zinc-700 hover:bg-muted"
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center lg:gap-1">
          <Link
            href="/about"
            aria-label={t("about")}
            aria-current={pathname === "/about" ? "page" : undefined}
            className={cn(
              "grid size-10 place-items-center rounded-full max-[359px]:size-8",
              pathname === "/about" ? "bg-zellige-soft text-zellige" : "hover:bg-muted"
            )}
          >
            <InfoIcon size={20} aria-hidden="true" />
          </Link>
          <LanguageSwitcher currentLocale={locale} />

          {inChat && <MenuButton locale={locale} />}
          <Button
            asChild
            className="ml-1 hidden whitespace-nowrap rounded-full md:inline-flex lg:ml-2"
          >
            <Link href="/chat" aria-current={inChat ? "page" : undefined}>
              <span className="lg:hidden">{t("ask")}</span>
              <span className="max-lg:hidden">{t("askAtlasAi")}</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
