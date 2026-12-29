import { type Metadata } from "next";
import { DedicatedChat } from "@/components/chatbot/DedicatedChat";
import { AskLanding, type LandingSpecialist } from "@/components/chatbot/AskLanding";
import { CHAT_THEMES } from "@/components/chatbot/chat-themes";
import { assistants, isLive } from "@/data/assistants";
import { translatedMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return translatedMetadata(locale, "chat", "/chat");
}

// Every live specialist gets a pain card on Zellija's landing, read from the
// one roster so a new helper shows up here without a second copy.
const specialists: LandingSpecialist[] = assistants.filter(isLive).map((assistant) => ({
  chatbot: assistant.chatbot!,
  name: assistant.name,
  chatPath: assistant.chatPath!,
  character: assistant.character!,
  lineArt: assistant.lineArt,
}));

export default function ChatPage() {
  return (
    <DedicatedChat
      theme={CHAT_THEMES.zellija}
      backPath="/"
      landing={<AskLanding specialists={specialists} />}
    />
  );
}
