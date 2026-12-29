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
  return translatedMetadata(locale, "bureaucracy", "/bureaucracy");
}

const CONFIG: AssistantLandingConfig = {
  chatbot: "dalilah",
  chatPath: "/bureaucracy/chat",
};

export default async function BureaucracyPage({ params }: { params: Promise<{ locale: string }> }) {
  // Required for static rendering: without it next-intl falls back to reading
  // the locale from headers, which opts this page back into rendering on demand.
  const { locale } = await params;
  setRequestLocale(locale);
  return <AssistantLanding config={CONFIG} />;
}
