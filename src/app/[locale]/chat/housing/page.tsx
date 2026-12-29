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
  return translatedMetadata(locale, "housing", "/chat/housing");
}

export default function HousingChatPage() {
  return (
    <>
      {/* Preload the avatar so there's zero delay when the chat UI mounts */}
      <link rel="preload" href="/riad.webp" as="image" type="image/webp" />
      <DedicatedChat theme={CHAT_THEMES.housing} backPath="/chat" />
    </>
  );
}
