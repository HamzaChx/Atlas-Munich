"use client";

/**
 * "Near me": one switch that keeps the closest places on the map.
 *
 * GDPR / privacy design:
 * - The browser's permission prompt is never triggered on load or on a single
 *   click. The first click opens this popover, which says in plain language
 *   what the location is used for, that it stays in the browser and that it is
 *   never stored. Only a second, deliberate "Allow" click calls the API.
 * - Withdrawing is easier than granting: pressing the button again turns it
 *   off and drops the position.
 * - There is nothing here about retention because nothing is retained, see
 *   `useGeolocation`.
 */

import { useTranslations } from "next-intl";
import { CircleNotchIcon, CrosshairSimpleIcon, XIcon } from "@phosphor-icons/react/dist/ssr";

import { buttonVariants } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { GeolocationStatus } from "@/hooks/useGeolocation";

interface LocationControlProps {
  /** Whether the map is showing the closest places right now. */
  active: boolean;
  /** How many places that is. */
  count: number;
  status: GeolocationStatus;
  isSupported: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Asks the browser for the position. */
  onRequest: () => void;
  onTurnOff: () => void;
}

const ERROR_KEYS: Partial<Record<GeolocationStatus, string>> = {
  denied: "location.errorDenied",
  timeout: "location.errorTimeout",
  unavailable: "location.errorUnavailable",
  error: "location.errorGeneric",
};

export function LocationControl({
  active,
  count,
  status,
  isSupported,
  open,
  onOpenChange,
  onRequest,
  onTurnOff,
}: LocationControlProps) {
  const t = useTranslations("places");
  const locating = status === "locating";
  const errorKey = ERROR_KEYS[status];

  const trigger = cn(
    "flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border px-4 text-base font-semibold transition-colors max-sm:min-w-12 max-sm:px-3",
    active
      ? "border-zellige bg-zellige-soft text-zellige"
      : "border-zinc-300 bg-card text-foreground hover:border-zellige hover:text-zellige"
  );

  if (active) {
    return (
      <button type="button" aria-pressed="true" onClick={onTurnOff} className={trigger}>
        {t("location.nearest", { count })}
        <XIcon size={16} aria-hidden="true" />
      </button>
    );
  }

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <button type="button" className={trigger}>
          {locating ? (
            <CircleNotchIcon size={18} className="animate-spin" aria-hidden="true" />
          ) : (
            <CrosshairSimpleIcon size={18} aria-hidden="true" />
          )}
          <span className="max-sm:sr-only">{t("location.button")}</span>
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-80 max-w-[calc(100vw-2.5rem)] rounded-2xl border-border p-5"
      >
        <p className="text-sm leading-relaxed text-zinc-700">{t("location.consentDescription")}</p>
        {errorKey && (
          <p role="alert" className="mt-3 text-sm font-semibold leading-relaxed text-acc-terra">
            {t(errorKey)}
          </p>
        )}
        <button
          type="button"
          onClick={onRequest}
          disabled={!isSupported || locating}
          className={buttonVariants({ className: "mt-4 w-full" })}
        >
          {locating ? t("location.locating") : t("location.allow")}
        </button>
      </PopoverContent>
    </Popover>
  );
}
