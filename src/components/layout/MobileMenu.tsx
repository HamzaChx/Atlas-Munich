"use client";

// ============================================
// Atlas Munich – mobile menu
//
// The full destination list plus language and install settings, opened by the
// hamburger button in MobileNav. Deliberately a plain full-screen page
// overlay rather than a bottom sheet: no drag handle, no rubber-band
// physics, nothing borrowed from native app chrome, just a view that
// replaces the current one and a close button that brings it back.
// ============================================

import { buttonVariants } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { DownloadSimpleIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { Brand } from "./Brand";
import { LanguageSwitcher } from "@/components/shared";
import { useInstallPrompt } from "@/components/pwa/use-install-prompt";
import type { Locale } from "@/i18n";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  onClose: () => void;
  locale: Locale;
}

interface MenuLink {
  label: string;
  href: string;

  exact?: boolean;
}

export function MobileMenu({ onClose, locale }: MobileMenuProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const { canInstall, promptInstall, isIos, isInstalled } = useInstallPrompt();

  const links: MenuLink[] = [
    { label: t("ask"), href: "/chat" },
    { label: t("map"), href: "/map" },
    { label: t("guides"), href: "/guides" },
    { label: t("community"), href: "/community" },
    { label: t("faq"), href: "/faq" },
  ];

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <>
      <div
        className="flex items-center justify-between px-5 pb-2"
        style={{ paddingTop: "max(1rem, calc(env(safe-area-inset-top, 0) + 0.75rem))" }}
      >
        <Brand onClick={onClose} />
        <button
          type="button"
          onClick={onClose}
          aria-label={t("closeMenu")}
          className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-500 outline-none transition-colors active:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-zellige/50"
        >
          <XIcon className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pt-2 safe-area-bottom">
        {links.map((link) => {
          const active = isActive(link.href, link.exact);

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={cn(
                "flex min-h-14 items-center gap-4 rounded-xl px-4 font-display text-xl tracking-tight font-semibold transition-colors active:scale-[0.99]",
                active ? "bg-zellige-soft text-zellige" : "text-zinc-800 active:bg-zinc-100"
              )}
            >
              {link.label}
            </Link>
          );
        })}

        {isIos && !isInstalled && !canInstall && (
          <details className="mx-1 mt-4 rounded-2xl bg-tint-blue p-4">
            <summary className="font-semibold">{t("installHelpTitle")}</summary>
            <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm">
              <li>{t("installIosStep1")}</li>
              <li>{t("installIosStep2")}</li>
            </ol>
          </details>
        )}
        {canInstall && (
          <div className="mx-1 mt-5 atlas-panel p-4">
            <p className="text-sm font-semibold text-zinc-900">{t("installApp")}</p>
            <p className="mt-1 text-sm leading-relaxed text-zinc-700">{t("installDesc")}</p>
            <button
              type="button"
              onClick={() => promptInstall()}
              className={buttonVariants({ className: "mt-3 w-full" })}
            >
              <DownloadSimpleIcon className="h-4 w-4" aria-hidden="true" />
              {t("install")}
            </button>
          </div>
        )}

        <div className="mx-1 mt-6">
          <p className="px-3 text-[0.9375rem] font-semibold text-zinc-600">{t("language")}</p>
          <div className="mt-2.5">
            <LanguageSwitcher currentLocale={locale} variant="inline" />
          </div>
        </div>
      </nav>
    </>
  );
}
