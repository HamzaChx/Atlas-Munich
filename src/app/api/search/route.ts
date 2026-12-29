import { NextRequest, NextResponse } from "next/server";
import { getTranslations } from "next-intl/server";

import { searchContent } from "@/data/content-search";
import { searchPlaces } from "@/data/places";
import { locales, defaultLocale, type Locale } from "@/i18n";
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limit";

/**
 * Backs the mobile "Search or ask" overlay. Runs server-side so the full
 * guides/places/faqs data files (and the ~50KB-per-locale guide translation
 * overlays) never reach the client bundle just for a nav search box.
 */

const LIMIT_PER_TYPE = 4;
const MAX_QUERY_CHARS = 200;

function parseLocale(value: string | null): Locale {
  return (locales as readonly string[]).includes(value ?? "") ? (value as Locale) : defaultLocale;
}

export async function GET(request: NextRequest) {
  const limit = checkRateLimit("search", getClientIdentifier(request.headers));
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    );
  }

  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "").trim().slice(0, MAX_QUERY_CHARS);
  const locale = parseLocale(searchParams.get("locale"));

  if (query.length < 2) {
    return NextResponse.json({ guides: [], places: [], faqs: [] });
  }

  const hits = await searchContent(query, locale, { limit: 24, typing: true });

  /* A guide is listed once, opened at the section that matched best. */
  const matchedGuides = new Map<
    string,
    { slug: string; title: string; summary: string; href: string }
  >();
  for (const hit of hits) {
    if (hit.kind !== "guide" || !hit.slug || matchedGuides.has(hit.slug)) continue;
    matchedGuides.set(hit.slug, {
      slug: hit.slug,
      title: hit.guideTitle ?? hit.heading,
      summary: hit.heading === hit.guideTitle ? hit.body.split("\n")[0] : hit.heading,
      href: hit.href,
    });
  }

  const matchedPlaces = searchPlaces(query).slice(0, LIMIT_PER_TYPE);
  const placesData =
    matchedPlaces.length > 0 ? await getTranslations({ locale, namespace: "placesData" }) : null;
  const localizedPlaces = matchedPlaces.map((place) => {
    const nameKey = `places.${place.slug}.name`;
    return {
      slug: place.slug,
      name: placesData?.has(nameKey) ? placesData(nameKey) : place.name,
      category: place.category,
      district: place.district,
    };
  });

  return NextResponse.json({
    guides: [...matchedGuides.values()].slice(0, LIMIT_PER_TYPE),
    places: localizedPlaces,
    faqs: hits
      .filter((hit) => hit.kind === "faq")
      .slice(0, LIMIT_PER_TYPE)
      .map((hit) => ({ id: hit.id, question: hit.heading })),
  });
}
