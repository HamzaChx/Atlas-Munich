import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DedicatedChat } from "@/components/chatbot/DedicatedChat";
import { AskLanding, type LandingSpecialist } from "@/components/chatbot/AskLanding";
import { CHAT_THEMES } from "@/components/chatbot/chat-themes";
import { assistants, isLive } from "@/data/assistants";
import { faqs } from "@/data/faqs";
import type { FAQ } from "@/types";
import { localizeFaqs } from "@/data/faqs-i18n";
import { translatedMetadata } from "@/lib/metadata";
import { BASE_URL, localizedUrl } from "@/lib/urls";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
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

const chatJsonLd = (locale: string, questions: FAQ[]) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Ask Zellija, Atlas Munich",
      url: localizedUrl(locale, "/chat"),
      applicationCategory: "ReferenceApplication",
      inLanguage: ["en", "fr", "de", "ary"],
      creator: [{ "@id": `${BASE_URL}/#hamza-chaouki` }, { "@id": `${BASE_URL}/#mohamed-nejjar` }],
    },
    {
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: questions.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
});

export default async function ChatPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const questions = await localizeFaqs(faqs.slice(0, 12), locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(chatJsonLd(locale, questions)) }}
      />
      <DedicatedChat
        theme={CHAT_THEMES.zellija}
        backPath="/"
        landing={<AskLanding specialists={specialists} />}
      />
    </>
  );
}
