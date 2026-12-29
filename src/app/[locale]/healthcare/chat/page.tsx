import { type Metadata } from "next";
import { DedicatedChat } from "@/components/chatbot/DedicatedChat";
import { CHAT_THEMES } from "@/components/chatbot/chat-themes";
import { translatedMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return translatedMetadata(locale, "healthcare", "/healthcare/chat");
}

export default function HealthcareChatPage() {
  return (
    <>
      <link rel="preload" href="/loubna.webp" as="image" type="image/webp" />
      <DedicatedChat theme={CHAT_THEMES.healthcare} backPath="/chat" />
    </>
  );
}
