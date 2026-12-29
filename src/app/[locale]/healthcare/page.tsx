import { setRequestLocale } from "next-intl/server";
import { Metadata } from "next";
import {
  AssistantLanding,
  type AssistantLandingConfig,
} from "@/components/chatbot/AssistantLanding";
import { translatedMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return translatedMetadata(locale, "healthcare", "/healthcare");
}

const CONFIG: AssistantLandingConfig = {
  chatbot: "loubna",
  chatPath: "/healthcare/chat",
};

export default async function HealthcarePage({ params }: { params: Promise<{ locale: string }> }) {
  // Required for static rendering: without it next-intl falls back to reading
  // the locale from headers, which opts this page back into rendering on demand.
  const { locale } = await params;
  setRequestLocale(locale);
  return <AssistantLanding config={CONFIG} />;
}
