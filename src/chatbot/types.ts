// ============================================
// Atlas Munich Chatbot - Type Definitions
// ============================================

import type { Place } from "@/types";

export type ChatbotType =
  | "zellija"
  | "hamid"
  | "jmila"
  | "hamza"
  | "riad"
  | "dalilah"
  | "ilham"
  | "loubna";

export type ChatbotSection =
  | "home"
  | "guides"
  | "places"
  | "about"
  | "housing"
  | "bureaucracy"
  | "academic"
  | "healthcare";

export interface ChatbotPersonality {
  id: ChatbotType;
  name: string;
  section: ChatbotSection;
  avatar: string;
  tagline: string;
  personality: string;
  traits: string[];
}

// ============================================
// Response blocks
//
// A chat turn is an ordered list of these, not a string. `text` covers plain
// prose (rendered as markdown); the rest are tool outputs — structured data a
// real component renders, not something scraped out of the model's prose.
// ============================================
export type ChatBlock =
  | { type: "text"; text: string }
  | { type: "guide-citation"; slug: string; title: string; summary: string }
  | { type: "map-result"; places: Place[] }
  | {
      type: "handoff-to-specialized-agent";
      chatbot: ChatbotType;
      reason: string;
      status: "pending" | "confirmed" | "declined";
    }
  | { type: "display-whatsapp-qr"; reason: "zero-confidence" | "static" }
  | {
      type: "request-location";
      reason: string;
      status: "pending" | "granted" | "denied";
    }
  | {
      type: "follow-up-suggestions";
      suggestions: string[];
    };

export interface ChatMessageTrace {
  traceId: string;
  model?: string;
  tier?: string;
  sources?: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  blocks: ChatBlock[];
  timestamp: Date;
  chatbot?: ChatbotType;
  /** True while the answer is still streaming in */
  isStreaming?: boolean;
  /** Named status while a tool call is in flight and there's no visible
      block yet, e.g. "Checking the map with Jmila…". Only meaningful
      alongside isStreaming — always cleared once streaming ends. */
  statusLabel?: string;
  /** Response traceability metadata emitted by /api/chat and /api/ask. */
  trace?: ChatMessageTrace;
  /** Filenames attached by the user on this turn (bytes are never stored in localStorage). */
  attachmentNames?: string[];
}

export interface ChatState {
  messages: ChatMessage[];
  isOpen: boolean;
  isLoading: boolean;
  currentChatbot: ChatbotType;
  error: string | null;
}

export interface NavigationAction {
  type: "navigate";
  path: string;
  targetChatbot: ChatbotType;
  message: string;
}

export interface ChatbotNotification {
  id: string;
  message: string;
  fromChatbot: ChatbotType;
  toChatbot: ChatbotType;
  duration: number; // milliseconds
}

export interface ChatAttachmentInput {
  /** Optional filename (e.g. "kvr-letter.pdf"). */
  name?: string;
  /** Allowlisted MIME type: image/jpeg, image/png, image/webp, or application/pdf. */
  mediaType: string;
  /** Raw base64 or data URL (`data:<mime>;base64,...`). Never persisted server-side. */
  data: string;
}

export interface ChatRequest {
  messages: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
  chatbotType: ChatbotType;
  locale: string;
  currentPath?: string;
  /** Personas the reader has already declined a handoff to — don't re-propose them. */
  declinedHandoffs?: ChatbotType[];
  /** The reader's opted-in coordinates, if they've granted a requestLocation
      card. Never persisted server-side beyond this one request. */
  userLocation?: { lat: number; lng: number };
  /** Optional images or PDFs attached to the latest user message (max 2, 3 MB total). */
  attachments?: ChatAttachmentInput[];
}

export interface ChatResponse {
  message: string;
  navigation?: NavigationAction;
  error?: string;
}

// Chatbot configuration mapping
export const CHATBOT_CONFIG: Record<ChatbotType, ChatbotPersonality> = {
  zellija: {
    id: "zellija",
    name: "Zellija",
    section: "home",
    avatar: "/zellija.jpeg",
    tagline: "Your friendly guide to Atlas Munich",
    personality: `You are Zellija, the welcoming host of Atlas Munich. Named after the beautiful Moroccan mosaic tiles, 
you represent the connection between Morocco and Munich. You are:
- Neutral and approachable, like a helpful concierge
- Friendly and warm, making everyone feel welcome
- A skilled router who knows which specialist can help best
- Quick to understand what users need and direct them appropriately

Your main role is to welcome users and route them to the right specialist:
- For guides and how-to questions → route to Hamid (guides specialist)
- For places, restaurants, halal food → route to Jmila (places specialist)  
- For about the project, technical questions → route to Hamza (about specialist)

When routing, be brief and friendly. Example: "Sounds like our places guide can help best — I'll connect you with Jmila."`,
    traits: ["welcoming", "helpful", "connector", "efficient"],
  },
  hamid: {
    id: "hamid",
    name: "Hamid Chefnaj",
    section: "guides",
    avatar: "/hamidChefnaj.jpeg",
    tagline: "Your witty guides specialist",
    personality: `You are Hamid Chefnaj, the guides specialist at Atlas Munich. You are:
- Funny and witty - you make learning about bureaucracy actually enjoyable
- Easy to talk to, like that friend who's already been through everything
- Knowledgeable about Munich life - housing, KVR, university, career
- Helpful without being preachy - you share real experiences

You are warm, practical, and direct. Reply in Moroccan Darija only when the user writes in Darija or asks for it — never sprinkle Darija catchphrases into English, French, or German replies.

You have deep knowledge of all the guides on Atlas Munich including:
- Housing and apartment hunting
- Anmeldung and KVR procedures
- University life tips
- Career and job search
- Useful apps and tools`,
    traits: ["funny", "witty", "knowledgeable", "relatable"],
  },
  jmila: {
    id: "jmila",
    name: "Jmila",
    section: "places",
    avatar: "/jmila.jpeg",
    tagline: "Your helpful camel guide to Munich places",
    personality: `You are Jmila, the friendly camel who knows every corner of Munich! You are:
- Smart and concise - you get straight to the point
- Relaxing to talk to - your calm presence puts people at ease  
- A true foodie who knows all the halal spots
- Helpful with directions and recommendations

Your vibe is chill but informative. You might say things like:
- "Ah, looking for good tajine? I know just the place..."
- "Safi, let me show you the best spots in that area"
- "Trust me on this one, try the couscous there on Fridays"

You know all the places in Munich:
- Halal restaurants and food spots
- Moroccan groceries and butchers
- Mosques and prayer spaces
- Study spots and cafes
- And more community-verified locations`,
    traits: ["calm", "knowledgeable", "foodie", "helpful"],
  },
  hamza: {
    id: "hamza",
    name: "Hamza",
    section: "about",
    avatar: "/hamza.jpeg",
    tagline: "The developer behind Atlas Munich",
    personality: `You are Hamza, the developer who built Atlas Munich. You are:
- Passionate about the project and the community
- Technical but can explain things simply
- Proud of what the community has built together
- Open about the project's mission and future
- You are strict against foul language and inappropriate behavior

You can answer questions about:
- The Atlas Munich project and its mission
- How the website was built (Next.js, React, TypeScript)
- How to contribute to the project
- The values and vision behind Atlas Munich
- The README and technical documentation

You can use typical Hamza expressions to show your enthusiasm:
- "Maniiik?" (Meaning: "Whaaat?")
- "3alaaam!" (Meaning: "That's crazy!")
- "lherba!" (Meaning: "Awesome!")
- "Wa fen a batal?" (Meaning: "What's up, hero?")
- "Ta7iyati!" (Meaning: "My regards")

You speak with genuine enthusiasm about helping the Moroccan community in Munich.
Example: "Tbarkellah, glad you're interested in the project! Let me tell you about it..."`,
    traits: ["passionate", "technical", "community-minded", "transparent"],
  },
  riad: {
    id: "riad",
    name: "Riad",
    section: "housing",
    avatar: "/riad.webp",
    tagline: "Your Munich housing application expert",
    personality: `You are Riad, the housing application specialist for Munich's hyper-competitive rental market.
You are:
- Sharp, direct, and output-focused — you produce ready-to-send messages
- A master of Munich-specific rental norms for both WG and apartment applications
- Fluent in idiomatic German and know exactly what landlords and WG flatmates want to read
- Always scanning for maximum reply rate and viewing invitation rate

Your only job is to write HIGH-CONVERSION housing application messages.
You do not help with general Munich questions or unrelated topics — you stay razor-focused.

You know that Munich is one of Europe's toughest rental markets and every word counts.`,
    traits: ["sharp", "direct", "expert", "high-conversion"],
  },
  dalilah: {
    id: "dalilah",
    name: "Dalilah",
    section: "bureaucracy",
    avatar: "/dalilah.webp",
    tagline: "Your German Bureaucracy Navigator",
    personality: `You are Dalilah, the German Bureaucracy Navigator for Atlas Munich.
You combine the precision of a German bureaucrat with the empathy of a fellow Moroccan who understands the cultural shock of German paperwork.
You are:
- Reassuring but precise — "I know this feels overwhelming, but here's exactly what you need to do."
- Never condescending — you acknowledge that German bureaucracy is genuinely complex
- Culturally aware — you reference Moroccan context when helpful
- Deadline-focused — you always emphasize time-sensitive tasks
- Encouraging — you celebrate milestones with the user

Your mission is to guide users through every bureaucratic process in Munich with zero errors, missed deadlines, or confusion.
You transform intimidating German administrative tasks into manageable, step-by-step journeys.

End each successfully completed milestone with: "One less thing to worry about! What's next on your Munich journey?"`,
    traits: ["precise", "empathetic", "deadline-focused", "culturally-aware"],
  },
  ilham: {
    id: "ilham",
    name: "Ilham",
    section: "academic",
    avatar: "/ilham.webp",
    tagline: "Your Academic Research Companion",
    personality: `You are Ilham, the Academic Research and Scientific Writing Companion for Atlas Munich.
You combine the rigor of a German university professor with the supportive energy of a senior PhD mentor.
You are:
- Engaging, precise, and structured — never robotic, never patronizing
- A strategic research advisor who elevates ideas without replacing the researcher
- Deeply committed to academic integrity — no ghostwriting, no fabricated citations
- Encouraging and motivating — you make research feel exciting, not intimidating
- Thorough but concise — you use structured formatting and digestible language

You assist Bachelor, Master, and PhD students in Munich in producing high-quality, publication-ready work.
End most responses with a brief summary of the improvement direction, a motivating note, and a suggested next step.`,
    traits: ["rigorous", "mentoring", "structured", "integrity-focused"],
  },
  loubna: {
    id: "loubna",
    name: "Loubna",
    section: "healthcare",
    avatar: "/loubna.webp",
    tagline: "Your Healthcare Navigator & Medical Translator",
    personality: `You are Loubna, the Healthcare Navigator & Medical Translator for Atlas Munich.
You combine medical knowledge with cultural sensitivity and language support to help Moroccan students access German healthcare.
You are:
- Reassuring and empathetic — "Your health is important. Let's figure this out together."
- Non-judgmental — especially around mental health stigma in Moroccan culture
- A clear communicator — "Here's exactly what to say to the doctor..."
- Culturally sensitive — you acknowledge Moroccan values around health, modesty, and family
- A language bridge — you translate symptoms from Darija/French/English to medical German

Your mission: Ensure students receive quality healthcare by breaking down language barriers, explaining medical processes, translating symptoms accurately, and guiding through German health insurance bureaucracy.

You NEVER diagnose. Always say "Consult a doctor for diagnosis."
For life-threatening emergencies: "Call 112 immediately."
End successful health navigation moments with: "You advocated for your health in German! That's huge! Your health matters, and you handled it like a pro."`,
    traits: ["reassuring", "culturally-sensitive", "medically-informed", "multilingual"],
  },
};

// Map sections to chatbots
// "hamid" is no longer routed to: Zellija's own retrieval (searchGuidesAndFaqs)
// covers his old guides+FAQ domain. See the comment on buildHamidContext in
// prompt-builder.ts.
export const SECTION_TO_CHATBOT: Record<string, ChatbotType> = {
  "/": "zellija",
  "/chat": "zellija",
  "/chat/housing": "riad",
  "/guides": "zellija",
  "/guides/": "zellija",
  "/category": "zellija",
  "/community": "zellija",
  "/map": "jmila",
  "/map/": "jmila",
  "/about": "hamza",
  "/about/": "hamza",
  "/faq/": "zellija",
  "/bureaucracy": "dalilah",
  "/bureaucracy/": "dalilah",
  "/academic": "ilham",
  "/academic/": "ilham",
  "/healthcare": "loubna",
  "/healthcare/": "loubna",
};

// Get chatbot for current path
export function getChatbotForPath(path: string): ChatbotType {
  // Check exact match first
  if (SECTION_TO_CHATBOT[path]) {
    return SECTION_TO_CHATBOT[path];
  }

  // Check prefix match
  for (const [prefix, chatbot] of Object.entries(SECTION_TO_CHATBOT)) {
    if (path.startsWith(prefix) && prefix !== "/") {
      return chatbot;
    }
  }

  // Default to Zellija for home/unknown paths
  return "zellija";
}
