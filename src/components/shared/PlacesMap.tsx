"use client";

import { memo } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

import { Place } from "@/types";
import { cn } from "@/lib/utils";
import type { Coordinates } from "@/lib/geo";
import type { GeolocationStatus } from "@/hooks/useGeolocation";
import type { RoadRoute, RouteErrorReason } from "@/lib/routing";
import type { Itinerary } from "@/lib/itinerary";

interface PlacesMapProps {
  places: Place[];
  /** Plural category names, for the counted legend */
  categoryLabels?: Record<string, string>;
  /** Singular category names, for a single marker's popup */
  categoryNames?: Record<string, string>;
  /** The visitor's opted-in position, shown as a marker. Never sent anywhere. */
  userLocation?: Coordinates | null;
  /** Ordered stop coordinates for a planned trip. Straight-line fallback,
      used only when the road route could not be fetched. */
  routePath?: [number, number][];
  /** The planned trip as real street geometry, when routing succeeded. */
  tripRoute?: RoadRoute | null;
  tripRouteStatus?: "idle" | "loading" | "error";
  tripRouteError?: RouteErrorReason | null;
  /** Re-runs the trip route fetch after a failure. */
  onRetryTripRoute?: () => void;
  /** Slugs already in the trip. */
  tripSlugs?: string[];
  /** The trip's stops, in the same order the Trip Planner numbers them,
      independent of the current category filter. Each gets its own
      destination pin, always visible, never absorbed into a cluster. */
  tripDestinations?: Place[];
  /** Real road distance per stop (slug -> km), so a place already in the
      trip shows the same number here as it does in the Trip Planner and on
      the drawn route, instead of the straight-line "near me" distance. */
  tripLegDistanceKm?: Record<string, number> | null;
  /** Adds a place to the trip if it is not already there and there is room. */
  onAddToTrip?: (slug: string) => void;
  tripFull?: boolean;
  /** One-tap hand-off to real navigation for the trip as it stands. */
  tripMapsUrl?: string | null;
  /** Status of the visitor's opt-in geolocation, to explain a stalled route. */
  locationStatus?: GeolocationStatus;
  isLocationSupported?: boolean;
  /** Triggers the browser's location prompt. Only ever called from a click. */
  onRequestLocation?: () => void;
  /** The planned trip, shown as a compact panel inside the map itself
      (under the legend) so seeing the route never means leaving the map. */
  tripItinerary?: Itinerary | null;
  onRemoveTripStop?: (slug: string) => void;
  onClearTrip?: () => void;
  /** Real road total distance, paired with `tripLegDistanceKm`. */
  totalRoadKm?: number | null;
  /** Centers the map on a specific place and opens its popup when requested from a list view. */
  focusRequest?: { slug: string; seq: number } | null;
  /** Hides the duplicate bottom legend bar on `< sm`. */
  hideMobileLegend?: boolean;
  className?: string;
}

function MapSkeleton({ className }: { className?: string }) {
  const t = useTranslations("places");
  return (
    <div className="overflow-hidden atlas-panel">
      <div className={cn("flex w-full items-center justify-center bg-muted", className)}>
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-zellige border-t-transparent" />
          <span className="text-sm text-zinc-500">{t("loadingMap")}</span>
        </div>
      </div>
    </div>
  );
}

/* Leaflet touches `window` on import, so the canvas is browser only */
const PlacesMapCanvas = dynamic(() => import("./PlacesMapCanvas"), {
  ssr: false,
  loading: () => <MapSkeleton className="h-[60vh] min-h-[26rem] sm:h-[38rem]" />,
});

export const PlacesMap = memo(function PlacesMap({
  places,
  categoryLabels,
  categoryNames,
  userLocation,
  routePath,
  tripRoute,
  tripRouteStatus,
  tripRouteError,
  onRetryTripRoute,
  tripSlugs,
  tripDestinations,
  tripLegDistanceKm,
  onAddToTrip,
  tripFull,
  tripMapsUrl,
  locationStatus,
  isLocationSupported,
  onRequestLocation,
  tripItinerary,
  onRemoveTripStop,
  onClearTrip,
  totalRoadKm,
  focusRequest = null,
  hideMobileLegend = false,
  className,
}: PlacesMapProps) {
  return (
    <PlacesMapCanvas
      places={places}
      categoryLabels={categoryLabels}
      categoryNames={categoryNames}
      userLocation={userLocation}
      routePath={routePath}
      tripRoute={tripRoute}
      tripRouteStatus={tripRouteStatus}
      tripRouteError={tripRouteError}
      onRetryTripRoute={onRetryTripRoute}
      tripSlugs={tripSlugs}
      tripDestinations={tripDestinations}
      tripLegDistanceKm={tripLegDistanceKm}
      onAddToTrip={onAddToTrip}
      tripFull={tripFull}
      tripMapsUrl={tripMapsUrl}
      locationStatus={locationStatus}
      isLocationSupported={isLocationSupported}
      onRequestLocation={onRequestLocation}
      tripItinerary={tripItinerary}
      onRemoveTripStop={onRemoveTripStop}
      onClearTrip={onClearTrip}
      totalRoadKm={totalRoadKm}
      focusRequest={focusRequest}
      hideMobileLegend={hideMobileLegend}
      className={cn("h-[60vh] min-h-[26rem] sm:h-[38rem]", className)}
    />
  );
});
