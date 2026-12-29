import { type Metadata } from "next";
import { DedicatedChat } from "@/components/chatbot/DedicatedChat";
import { AskLanding, type LandingSpecialist } from "@/components/chatbot/AskLanding";
import { CHAT_THEMES } from "@/components/chatbot/chat-themes";
import { assistants, isLive } from "@/data/assistants";
import { faqs } from "@/data/faqs";
import { BASE_URL } from "@/lib/urls";

export const metadata: Metadata = {
  title: "Chno darrek? Ask Zellija · Atlas Munich",
  description:
    "Tell Zellija what's bothering you in Munich: rent, paperwork, health or your thesis — in English, French, German, or Darija.",
};

// Every live specialist gets a pain card on Zellija's landing, read from the
// one roster so a new helper shows up here without a second copy.
const specialists: LandingSpecialist[] = assistants.filter(isLive).map((assistant) => ({
  chatbot: assistant.chatbot!,
  name: assistant.name,
  chatPath: assistant.chatPath!,
  character: assistant.character!,
  lineArt: assistant.lineArt,
}));

const chatFaqJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Ask Zellija — Atlas Munich",
      url: `${BASE_URL}/chat`,
      applicationCategory: "ReferenceApplication",
      inLanguage: ["en", "fr", "de", "ary"],
      creator: [{ "@id": `${BASE_URL}/#hamza-chaouki` }, { "@id": `${BASE_URL}/#mohamed-nejjar` }],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.slice(0, 12).map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function ChatPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(chatFaqJsonLd) }}
      />
      <DedicatedChat
        theme={CHAT_THEMES.zellija}
        backPath="/"
        landing={<AskLanding specialists={specialists} />}
      />
    </>
  );
}
