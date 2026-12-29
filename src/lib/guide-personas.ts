// ============================================
// Which persona owns a guide
//
// A guide ends with the assistant who owns its topic: "Still have a question?"
// opens their chat. Career sits with Dalilah because the rules that decide whether a
// student may work (the 140-day limit) are residence law. Useful apps have no
// owner, so those guides carry no prompt.
// ============================================

import type { CategoryKey } from "@/types";
import type { ChatbotType } from "@/chatbot/types";
import { assistants } from "@/data/assistants";
import { ASSISTANT_ACCENTS, type AssistantAccent } from "@/components/chatbot/chat-themes";

export interface GuidePersona extends AssistantAccent {
  name: string;
  avatar: string;
  chatPath: string;
}

const OWNER: Partial<Record<CategoryKey, ChatbotType>> = {
  "rent-housing": "riad",
  "kvr-residence": "dalilah",
  "university-life": "ilham",
  career: "dalilah",
  "health-insurance": "loubna",
};

export function personaForCategory(categoryKey: CategoryKey): GuidePersona | null {
  const chatbot = OWNER[categoryKey];
  if (!chatbot) return null;
  const assistant = assistants.find((a) => a.chatbot === chatbot);
  if (!assistant?.avatar || !assistant.chatPath) return null;
  return {
    ...ASSISTANT_ACCENTS[chatbot],
    name: assistant.name,
    avatar: assistant.avatar,
    chatPath: assistant.chatPath,
  };
}
