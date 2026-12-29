import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { HubPage } from "@/components/hubs/HubPage";
import { translatedMetadata } from "@/lib/metadata";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return translatedMetadata(locale, "guides", "/guides");
}

export default async function GuidesPage({ params }: PageProps) {
  // Required for static rendering: without it next-intl falls back to reading
  // the locale from headers, which opts this page back into rendering on demand.
  const { locale } = await params;
  setRequestLocale(locale);
  return <HubPage hubKey="lifestyle" locale={locale} />;
}
