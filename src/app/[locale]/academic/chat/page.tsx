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
  return translatedMetadata(locale, "academic", "/academic/chat");
}

export default function AcademicChatPage() {
  return (
    <>
      <link rel="preload" href="/ilham.webp" as="image" type="image/webp" />
      <DedicatedChat theme={CHAT_THEMES.academic} backPath="/chat" />
    </>
  );
}
