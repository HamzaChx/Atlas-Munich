"use client";

/**
 * The directory's second view: an index that drives a spotlight.
 *
 * The left column lists every result and the right column shows whichever place
 * is selected. Below `lg` there is no room for two columns, so the spotlight
 * opens as a bottom sheet over the index: the list keeps its scroll position,
 * and the back gesture dismisses the sheet.
 *
 * The category and the result count already sit in the filter row above, so
 * neither is repeated here.
 */

import * as React from "react";
import { Link } from "@/i18n/navigation";
import { Star } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { track } from "@vercel/analytics";

import { Place } from "@/types";
import { BottomSheet, BottomSheetContent } from "@/components/ui/bottom-sheet";
import { cn } from "@/lib/utils";
import { placeDirectionsUrl } from "@/lib/maps";
import { formatDistanceKm } from "@/lib/geo";
import { fallbackAccent, placeAccents } from "./place-accents";

interface PlacesBrowserProps {
  places: Place[];
  /** Names the list for screen readers, normally the active category. */
  label: string;
  /** Slugs currently in the planned trip. */
  tripSlugs?: string[];
  onToggleTrip?: (slug: string) => void;
  /** At the stop cap, so adding is disabled but removing is not. */
  tripFull?: boolean;
  className?: string;
}

/** "Munich" is the catch-all district in the data, so prefer the street line. */
function locality(place: Place) {
  return place.district && place.district !== "Munich"
    ? place.district
    : place.address.split(",")[0];
}

const actionClass =
  "inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full px-5 text-[0.9375rem] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-foreground";

const secondaryActionClass = cn(
  actionClass,
  "flex-1 bg-card text-foreground transition-colors hover:bg-muted sm:flex-none"
);

function Rating({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 tabular-nums", className)}>
      <Star aria-hidden="true" className="h-4 w-4 fill-acc-saffron text-acc-saffron" />
      {value}
    </span>
  );
}

/** The selected place, shown large on its category's tint. */
function Spotlight({
  place,
  className,
  inTrip = false,
  onToggleTrip,
  tripFull = false,
}: {
  place: Place;
  className?: string;
  inTrip?: boolean;
  onToggleTrip?: (slug: string) => void;
  tripFull?: boolean;
}) {
  const t = useTranslations("places");
  const locale = useLocale();
  const accent = placeAccents[place.category] ?? fallbackAccent;

  return (
    <div className={cn("rounded-[1.75rem] p-6 sm:p-10", accent.tint, className)}>
      <h3 className="display-wide font-display text-balance text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-foreground [overflow-wrap:anywhere] sm:text-[2.5rem]">
        {place.name}
      </h3>
      <p className="mt-3 text-base text-zinc-700 dark:text-zinc-300">{place.address}</p>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-base font-semibold text-foreground empty:hidden">
        {place.rating && (
          <span className="inline-flex items-center gap-1.5">
            <Rating value={place.rating} />
            {place.reviewCount && (
              <span className="font-normal tabular-nums text-zinc-700 dark:text-zinc-300">
                ({place.reviewCount})
              </span>
            )}
          </span>
        )}
        {place.price && <span>{place.price}</span>}
        {place.distanceKm !== undefined && (
          <span>
            {t("location.away", { distance: formatDistanceKm(place.distanceKm, locale) })}
          </span>
        )}
        {place.verified && <span>{t("card.verified")}</span>}
        {place.openingHours && <span>{place.openingHours}</span>}
      </div>

      {place.description && (
        <p className="mt-8 max-w-[60ch] text-[1.0625rem] leading-relaxed text-foreground">
          {place.description}
        </p>
      )}

      {place.tags.length > 0 && (
        <p className="mt-3 max-w-[60ch] text-[0.9375rem] leading-relaxed text-zinc-700 first-letter:uppercase dark:text-zinc-300">
          {place.tags.map((tag) => tag.replace(/-/g, " ")).join(", ")}
        </p>
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href={placeDirectionsUrl(place)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            track("place_directions_click", { place: place.slug, category: place.category })
          }
          className={cn(
            actionClass,
            accent.dot,
            "w-full px-6 text-card transition-opacity hover:opacity-90 sm:w-auto"
          )}
        >
          {t("card.directions")}
        </Link>
        {/* Adding a stop is a secondary action beside Directions: most
            readers still want one place, not a route. */}
        {onToggleTrip && (
          <button
            type="button"
            onClick={() => onToggleTrip(place.slug)}
            disabled={!inTrip && tripFull}
            className={cn(
              secondaryActionClass,
              "disabled:cursor-not-allowed disabled:opacity-50",
              inTrip && accent.text
            )}
          >
            {t(inTrip ? "trip.remove" : "trip.add")}
          </button>
        )}
        {place.website && (
          <Link
            href={place.website}
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryActionClass}
          >
            {t("card.website")}
          </Link>
        )}
        {place.instagram && (
          <Link
            href={place.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryActionClass}
          >
            {t("card.instagram")}
          </Link>
        )}
        {place.phone && (
          <a href={`tel:${place.phone}`} className={secondaryActionClass}>
            {t("card.call")}
          </a>
        )}
      </div>
    </div>
  );
}

export function PlacesBrowser({
  places,
  label,
  tripSlugs = [],
  onToggleTrip,
  tripFull = false,
  className,
}: PlacesBrowserProps) {
  const locale = useLocale();

  const [selectedSlug, setSelectedSlug] = React.useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const rowRefs = React.useRef(new Map<string, HTMLButtonElement>());

  /* Below `lg` the detail opens as a sheet over the list instead of pushing
     the list down, so the reader keeps their place in the index. The sheet is
     never opened on desktop, where the spotlight column is already visible. */
  const selectPlace = (slug: string) => {
    setSelectedSlug(slug);
    if (window.matchMedia("(max-width: 1023.98px)").matches) setSheetOpen(true);
  };

  /* Rotating a phone into a wide layout would otherwise leave a sheet
     floating over a spotlight showing the very same place. */
  React.useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const sync = () => wide.matches && setSheetOpen(false);
    wide.addEventListener("change", sync);
    return () => wide.removeEventListener("change", sync);
  }, []);

  /* Filtering can remove whatever was selected; fall back to the first result. */
  const selected =
    places.find((p) => p.slug === selectedSlug) ?? (places.length > 0 ? places[0] : null);

  const move = (delta: number) => {
    if (!selected) return;
    const index = places.findIndex((p) => p.slug === selected.slug);
    const next = places[Math.min(places.length - 1, Math.max(0, index + delta))];
    if (!next) return;
    setSelectedSlug(next.slug);
    rowRefs.current.get(next.slug)?.scrollIntoView({ block: "nearest" });
    rowRefs.current.get(next.slug)?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      move(-places.length);
    } else if (event.key === "End") {
      event.preventDefault();
      move(places.length);
    }
  };

  if (!selected) return null;

  return (
    <div
      className={cn(
        "grid grid-cols-1 items-start gap-5 lg:grid-cols-[20rem_minmax(0,1fr)] xl:grid-cols-[22rem_minmax(0,1fr)]",
        className
      )}
    >
      <div className="overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-border">
        <div
          role="listbox"
          aria-label={label}
          onKeyDown={onKeyDown}
          className="max-h-[68vh] overflow-y-auto overscroll-contain p-2 lg:max-h-[min(32rem,calc(100vh-17rem))]"
        >
          {places.map((place) => {
            const active = place.slug === selected.slug;
            const accent = placeAccents[place.category] ?? fallbackAccent;
            return (
              <button
                key={place.slug}
                ref={(node) => {
                  if (node) rowRefs.current.set(place.slug, node);
                  else rowRefs.current.delete(place.slug);
                }}
                type="button"
                role="option"
                aria-selected={active}
                /* Roving tabstop: Tab reaches the list once, the arrow keys
                   walk it from there. */
                tabIndex={active ? 0 : -1}
                onClick={() => selectPlace(place.slug)}
                className={cn(
                  "flex w-full items-start gap-4 rounded-[1.25rem] px-4 py-3 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-foreground",
                  active ? accent.tint : "hover:bg-muted"
                )}
              >
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block truncate text-base font-semibold",
                      active ? accent.text : "text-foreground"
                    )}
                  >
                    {place.name}
                  </span>
                  <span className="block truncate text-sm text-zinc-600 dark:text-zinc-300">
                    {locality(place)}
                  </span>
                </span>
                <span className="flex shrink-0 flex-col items-end text-sm tabular-nums text-zinc-600 dark:text-zinc-300">
                  {place.rating && <Rating value={place.rating} className="h-6" />}
                  {place.distanceKm !== undefined && (
                    <span>{formatDistanceKm(place.distanceKm, locale)}</span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <Spotlight
        place={selected}
        className="hidden lg:block"
        inTrip={tripSlugs.includes(selected.slug)}
        onToggleTrip={onToggleTrip}
        tripFull={tripFull}
      />

      {/* The same card as a sheet on phones */}
      <BottomSheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <BottomSheetContent title={selected.name} hideTitle className="lg:hidden">
          <Spotlight
            place={selected}
            inTrip={tripSlugs.includes(selected.slug)}
            onToggleTrip={onToggleTrip}
            tripFull={tripFull}
          />
        </BottomSheetContent>
      </BottomSheet>
    </div>
  );
}
