"use client";

// ============================================
// Atlas Munich – install banner
//
// A slide-in card above the tab bar rather than an interstitial: it waits for
// the second visit, so a first-time reader is never interrupted, and it never
// covers the tabs.
// ============================================

import { buttonVariants } from "@/components/ui/button";
import * as React from "react";
import { useTranslations } from "next-intl";
import { DownloadSimpleIcon, XIcon } from "@phosphor-icons/react/dist/ssr";

import { usePathname } from "@/i18n/navigation";
import { dismissInstall, shouldOfferInstall, useInstallPrompt } from "./use-install-prompt";

export function InstallBanner() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const { canInstall, promptInstall } = useInstallPrompt();
  const [eligible, setEligible] = React.useState(false);

  React.useEffect(() => {
    // localStorage is browser-only, so eligibility can only be settled here.
    setEligible(shouldOfferInstall());
  }, []);

  if (!eligible || !canInstall || pathname.split("/").includes("chat")) return null;

  return (
    <div
      className="pwa-banner-enter fixed inset-x-3 bottom-[5.5rem] z-[59] rounded-2xl bg-card p-4 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.3)] ring-1 ring-border md:hidden"
      style={{ marginBottom: "env(safe-area-inset-bottom, 0)" }}
      role="complementary"
    >
      <button
        type="button"
        onClick={() => {
          dismissInstall();
          setEligible(false);
        }}
        aria-label={t("notNow")}
        className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 active:bg-zinc-100"
      >
        <XIcon className="h-4 w-4" />
      </button>

      <p className="pr-8 text-sm font-semibold text-zinc-900">{t("installApp")}</p>
      <p className="mt-1 pr-8 text-[13px] leading-relaxed text-zinc-500">{t("installDesc")}</p>
      <button
        type="button"
        onClick={async () => {
          await promptInstall();
          dismissInstall();
          setEligible(false);
        }}
        className={buttonVariants({ className: "mt-3 w-full text-sm" })}
      >
        <DownloadSimpleIcon className="h-4 w-4" aria-hidden="true" />
        {t("install")}
      </button>
    </div>
  );
}
