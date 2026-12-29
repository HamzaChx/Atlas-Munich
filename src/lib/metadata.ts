import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor, localizedUrl } from "@/lib/urls";

/** OpenGraph wants a full territory code, not the bare language tag. */
export const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
};

/** Pages whose title and description live in the `meta` message namespace. */
export type MetaKey =
  | "home"
  | "guides"
  | "community"
  | "about"
  | "map"
  | "chat"
  | "housing"
  | "bureaucracy"
  | "academic"
  | "healthcare"
  | "privacy"
  | "terms";

/**
 * Everything a page says about itself to a search engine or a link preview,
 * in the reader's language.
 *
 * Next replaces a parent's `openGraph` whole instead of merging it, so a page
 * that sets only a title there loses the image, the locale and the site name.
 * Building the object in one place is what keeps them.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const image = {
    url: `/og/${locale}.png`,
    width: 1200,
    height: 630,
    alt: "Atlas Munich",
  };
  return {
    title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Atlas Munich",
      url: localizedUrl(locale, path),
      locale: OG_LOCALE[locale as Locale],
      alternateLocale: routing.locales
        .filter((other) => other !== locale)
        .map((other) => OG_LOCALE[other]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** `pageMetadata` for a page that is described in the `meta` namespace. */
export async function translatedMetadata(
  locale: string,
  key: MetaKey,
  path: string
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path,
    title: t(`${key}.title`),
    description: t(`${key}.description`),
  });
}
