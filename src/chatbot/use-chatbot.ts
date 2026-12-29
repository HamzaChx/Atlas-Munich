"use client";

// ============================================
// Atlas Munich Chatbot - React Hook
// ============================================

import { useState, useCallback, useRef, useEffect, useLayoutEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { track } from "@vercel/analytics";
import {
  readUIMessageStream,
  parseJsonEventStream,
  uiMessageChunkSchema,
  isToolUIPart,
  getToolName,
  type UIMessage,
  type UIMessageChunk,
  type UIMessagePart,
  type UIDataTypes,
  type UITools,
} from "ai";
import {
  type ChatAttachmentInput,
  type ChatBlock,
  type ChatMessage,
  type ChatMessageTrace,
  type ChatbotType,
  getChatbotForPath,
  CHATBOT_CONFIG,
} from "./types";
// Locale-free on purpose: with the plain Next hooks, /fr/bureaucracy matched no
// persona and a handoff dropped the reader back into English.
import { usePathname, useRouter } from "@/i18n/navigation";
import { setPendingMessage } from "@/components/chatbot/chat-seed";
import { getDeclinedHandoffs, addDeclinedHandoff } from "./declined-handoffs";
import type {
  CitedGuide,
  ProposeHandoffInput,
  RequestLocationInput,
  SuggestFollowUpsInput,
} from "./tools";
import { assistants } from "@/data/assistants";
import { useGeolocation } from "@/hooks/useGeolocation";
import type { Place } from "@/types";

interface UseChatbotOptions {
  initialChatbot?: ChatbotType;
}

interface UseChatbotReturn {
  messages: ChatMessage[];
  /** False until the thread saved on this device has been read. */
  restored: boolean;
  isLoading: boolean;
  error: string | null;
  currentChatbot: ChatbotType;
  chatbotConfig: (typeof CHATBOT_CONFIG)[ChatbotType];
  isOpen: boolean;
  sendMessage: (
    content: string,
    attachments?: ChatAttachmentInput[],
    contextPath?: string
  ) => Promise<void>;
  clearMessages: () => void;
  toggleOpen: () => void;
  setIsOpen: (open: boolean) => void;
  confirmHandoff: (messageId: string) => void;
  denyHandoff: (messageId: string) => void;
  confirmLocationRequest: (messageId: string) => void;
  denyLocationRequest: (messageId: string) => void;
}

// Generate unique ID
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

// Per-bot conversation history, kept across visits on this device so closing
// the tab (or coming back tomorrow) doesn't lose it.
const STORAGE_PREFIX = "atlas-chat:";

function loadStoredMessages(chatbot: ChatbotType): ChatMessage[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + chatbot);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<Omit<ChatMessage, "timestamp"> & { timestamp: string }>;
    // Leaving mid-answer stores a message that still claims to be streaming.
    // Nothing will ever finish it, so it comes back as whatever had arrived.
    return parsed
      .filter((msg) => msg.blocks.length > 0)
      .map((msg) => ({
        ...msg,
        isStreaming: false,
        statusLabel: undefined,
        timestamp: new Date(msg.timestamp),
      }));
  } catch {
    return [];
  }
}

function saveStoredMessages(chatbot: ChatbotType, messages: ChatMessage[]): void {
  if (typeof window === "undefined") return;
  try {
    if (messages.length === 0) {
      window.localStorage.removeItem(STORAGE_PREFIX + chatbot);
    } else {
      window.localStorage.setItem(STORAGE_PREFIX + chatbot, JSON.stringify(messages));
    }
  } catch {
    // localStorage unavailable (private mode, quota) — degrade to in-memory only.
  }
}

/** A block list collapsed back to plain text, for the outgoing conversation
    history (and for "copy message") — a text transcript, not our rendering
    structure. */
export function blocksToText(blocks: ChatBlock[]): string {
  return blocks
    .map((block) => {
      switch (block.type) {
        case "text":
          return block.text;
        case "handoff-to-specialized-agent":
          return `[Proposed connecting the user with ${block.chatbot}: ${block.reason}]`;
        case "guide-citation":
          return `[Cited guide: ${block.title}]`;
        case "map-result":
          return `[Showed ${block.places.length} places on a map]`;
        case "display-whatsapp-qr":
          return "[Suggested joining the WhatsApp community]";
        case "request-location":
          return `[Asked to use the user's location: ${block.reason}]`;
        default:
          return "";
      }
    })
    .filter(Boolean)
    .join("\n");
}

/** Turns the AI SDK's message parts into our own block shape. Recomputed
    fresh from the full part list on every update, so it's safe to call
    repeatedly while a message is still streaming. */
function partsToBlocks(parts: UIMessagePart<UIDataTypes, UITools>[]): ChatBlock[] {
  const blocks: ChatBlock[] = [];

  for (const part of parts) {
    if (part.type === "text") {
      if (part.text) blocks.push({ type: "text", text: part.text });
      continue;
    }

    if (!isToolUIPart(part)) continue;
    // Only a fully-formed input is safe to render — while streaming, partial
    // JSON args can be malformed.
    if (part.state !== "input-available" && part.state !== "output-available") continue;

    const toolName = getToolName(part);

    if (toolName === "proposeHandoff") {
      const input = part.input as Partial<ProposeHandoffInput> | undefined;
      if (input?.chatbot && input?.reason) {
        blocks.push({
          type: "handoff-to-specialized-agent",
          chatbot: input.chatbot,
          reason: input.reason,
          status: "pending",
        });
      }
      continue;
    }

    if (toolName === "citeGuide") {
      // The title and summary come from our own data, so wait for them.
      if (part.state !== "output-available") continue;
      const guide = part.output as Partial<CitedGuide> | undefined;
      if (!guide?.slug || !guide.title || !guide.summary) continue;
      const { slug, title, summary } = guide;
      const cited = blocks.some((block) => block.type === "guide-citation" && block.slug === slug);
      if (!cited) blocks.push({ type: "guide-citation", slug, title, summary });
      continue;
    }

    if (toolName === "showWhatsAppFallback") {
      if (!blocks.some((block) => block.type === "display-whatsapp-qr")) {
        blocks.push({ type: "display-whatsapp-qr", reason: "zero-confidence" });
      }
      continue;
    }

    if (toolName === "requestLocation") {
      const input = part.input as Partial<RequestLocationInput> | undefined;
      if (input?.reason) {
        blocks.push({ type: "request-location", reason: input.reason, status: "pending" });
      }
      continue;
    }

    if (toolName === "searchPlaces") {
      // Only meaningful once the server-side lookup has actually run.
      if (part.state !== "output-available") continue;
      const output = part.output as { places?: Place[] } | undefined;
      if (output?.places && output.places.length > 0) {
        blocks.push({ type: "map-result", places: output.places });
      }
      continue;
    }

    if (toolName === "suggestFollowUps") {
      const input = part.input as Partial<SuggestFollowUpsInput> | undefined;
      const clean = (input?.suggestions ?? [])
        .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
        .slice(0, 2);
      if (clean.length > 0) {
        blocks.push({ type: "follow-up-suggestions", suggestions: clean });
      }
      continue;
    }

    // searchGuidesAndFaqs grounds the model's own text — it has no block of
    // its own, so it's intentionally not handled here.
  }

  return blocks;
}

/** Which lookup is still running, so an empty bubble can say what it is waiting
    for. The tools that only draw a card resolve instantly and have no status. */
function pendingLookup(
  parts: UIMessagePart<UIDataTypes, UITools>[]
): "searchingGuides" | "searchingPlaces" | "searchingOfficial" | undefined {
  for (const part of parts) {
    if (!isToolUIPart(part) || part.state === "output-available") continue;
    const toolName = getToolName(part);
    if (toolName === "searchGuidesAndFaqs") return "searchingGuides";
    if (toolName === "searchPlaces") return "searchingPlaces";
    if (toolName === "webSearch") return "searchingOfficial";
  }
  return undefined;
}

/** What went wrong, as far as the reader can do something about it. */
function failureKey(
  status: number | undefined
): "offline" | "rateLimited" | "unavailable" | "sendFailed" {
  if (typeof navigator !== "undefined" && !navigator.onLine) return "offline";
  if (status === 429) return "rateLimited";
  if (status === 503) return "unavailable";
  return "sendFailed";
}

/** The server only reads the last 20 turns and refuses very long requests, so
    a thread kept for months must not be sent whole. */
const SENT_HISTORY = 20;

/** Adapts the response body (a JSON event / SSE stream) into the plain
    `ReadableStream<UIMessageChunk>` `readUIMessageStream` expects. */
function toUIMessageChunkStream(body: ReadableStream<Uint8Array>): ReadableStream<UIMessageChunk> {
  const parsed = parseJsonEventStream({ stream: body, schema: uiMessageChunkSchema });
  const reader = parsed.getReader();
  return new ReadableStream<UIMessageChunk>({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) {
        controller.close();
        return;
      }
      if (value.success) controller.enqueue(value.value);
      else controller.error(value.error);
    },
    cancel() {
      reader.releaseLock();
    },
  });
}

export function useChatbot(options: UseChatbotOptions = {}): UseChatbotReturn {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("chatbot.ui");

  // Determine chatbot based on current path
  const getPageChatbot = useCallback((): ChatbotType => {
    if (options.initialChatbot) return options.initialChatbot;
    return getChatbotForPath(pathname);
  }, [pathname, options.initialChatbot]);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [restored, setRestored] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentChatbot, setCurrentChatbot] = useState<ChatbotType>(getPageChatbot);
  const [isOpen, setIsOpen] = useState(false);
  const [declinedHandoffs, setDeclinedHandoffs] = useState<ChatbotType[]>(getDeclinedHandoffs);
  const geolocation = useGeolocation();

  // Track the previous path to detect navigation
  const previousPathRef = useRef<string>(pathname);

  const abortControllerRef = useRef<AbortController | null>(null);
  // Set while waiting on the browser's own permission prompt after the user
  // clicked "Share location" on a request-location card, so the async result
  // (granted, denied, or errored) can be traced back to that specific card.
  const pendingLocationMessageIdRef = useRef<string | null>(null);

  // Persist the active bot's thread as it grows, so a page navigation (or a
  // tab reload, or coming back tomorrow) doesn't lose it.
  useEffect(() => {
    // Before the saved thread is back, `messages` is empty and would erase it.
    if (restored) saveStoredMessages(currentChatbot, messages);
  }, [restored, currentChatbot, messages]);

  // The server cannot know the saved thread, so reading it in the initial state
  // made the first render differ from the page's HTML. A layout effect puts it
  // back before anything is painted.
  useLayoutEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMessages(loadStoredMessages(getPageChatbot()));
    setRestored(true);
    // Only on mount: navigation is handled just below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // When path changes, switch to the new page's chatbot and load *that
  // bot's* saved thread instead of wiping it — a confirmed handoff seeds this
  // via setPendingMessage below, so context carries over.
  useEffect(() => {
    const newChatbot = getPageChatbot();

    // Only trigger if the path actually changed (not on initial mount)
    if (previousPathRef.current !== pathname) {
      previousPathRef.current = pathname;

      setCurrentChatbot(newChatbot);
      setMessages(loadStoredMessages(newChatbot));
      setError(null);
    }
  }, [pathname, getPageChatbot]);

  // An unmount deliberately does not abort the request in flight. Strict Mode
  // fake-unmounts every component once in dev, so a request kicked off by that
  // same mount (the pending-handoff auto-send) would be cancelled before it
  // could resolve. React ignores state updates after a real unmount.

  const sendMessage = useCallback(
    async (content: string, attachments?: ChatAttachmentInput[], contextPath?: string) => {
      const trimmed = content.trim();
      const hasFiles = Boolean(attachments && attachments.length > 0);
      if ((!trimmed && !hasFiles) || isLoading) return;

      // Cancel any pending request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      const displayText = trimmed || t("attachedFiles", { count: attachments?.length ?? 0 });

      // Add user message (keep only filenames in state/localStorage, never raw bytes)
      const userMessage: ChatMessage = {
        id: generateId(),
        role: "user",
        blocks: [{ type: "text", text: displayText }],
        timestamp: new Date(),
        chatbot: currentChatbot,
        ...(hasFiles ? { attachmentNames: attachments!.map((a) => a.name || a.mediaType) } : {}),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
      setError(null);

      // Tracked outside the try so a failed stream can clean up its placeholder
      let assistantId: string | null = null;
      let failedStatus: number | undefined;

      try {
        const apiMessages = [...messages, userMessage].slice(-SENT_HISTORY).map((msg) => ({
          role: msg.role,
          content: blocksToText(msg.blocks),
        }));

        const response = await fetch("/api/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messages: apiMessages,
            chatbotType: currentChatbot,
            locale,
            currentPath: contextPath ?? pathname,
            declinedHandoffs,
            userLocation: geolocation.coords ?? undefined,
            ...(hasFiles ? { attachments } : {}),
          }),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok || !response.body) {
          failedStatus = response.status;
          throw new Error(`Chat request failed with ${response.status}`);
        }

        const traceId = response.headers.get("x-atlas-trace-id");
        const sourcesRaw = response.headers.get("x-atlas-sources");
        const trace: ChatMessageTrace | undefined = traceId
          ? {
              traceId,
              model: response.headers.get("x-atlas-model") ?? undefined,
              tier: response.headers.get("x-atlas-tier") ?? undefined,
              sources: sourcesRaw
                ? sourcesRaw
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                : undefined,
            }
          : undefined;

        // Add placeholder assistant message and fill it in as parts arrive
        assistantId = generateId();
        const id = assistantId;
        const assistantMessage: ChatMessage = {
          id,
          role: "assistant",
          blocks: [],
          timestamp: new Date(),
          chatbot: currentChatbot,
          isStreaming: true,
          trace,
        };
        setMessages((prev) => [...prev, assistantMessage]);

        const chunkStream = toUIMessageChunkStream(response.body);
        // A provider failure arrives inside a 200 stream. Without a handler it
        // is swallowed and the reader is left with an empty bubble.
        let streamError: unknown;
        let received = false;

        let firstUpdate = true;
        const updates = readUIMessageStream<UIMessage>({
          stream: chunkStream,
          onError: (cause) => {
            streamError = cause;
          },
        });
        for await (const uiMessage of updates) {
          if (firstUpdate) {
            firstUpdate = false;
            setIsLoading(false);
          }
          const blocks = partsToBlocks(uiMessage.parts);
          received = blocks.length > 0;
          const lookup = received ? undefined : pendingLookup(uiMessage.parts);
          const statusLabel = lookup && t(lookup);
          setMessages((prev) =>
            prev.map((msg) => (msg.id === id ? { ...msg, blocks, statusLabel } : msg))
          );
        }

        if (streamError || !received) throw streamError ?? new Error("The answer was empty");

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === id ? { ...msg, isStreaming: false, statusLabel: undefined } : msg
          )
        );
      } catch (err) {
        const cancelled = err instanceof Error && err.name === "AbortError";

        // A half-written or empty bubble is worse than none: drop it if nothing
        // arrived, otherwise keep what the user already read and stop the caret.
        if (assistantId) {
          const id = assistantId;
          setMessages((prev) =>
            prev
              .filter((msg) => !(msg.id === id && msg.blocks.length === 0))
              .map((msg) => (msg.id === id ? { ...msg, isStreaming: false } : msg))
          );
        }

        if (cancelled) return;
        setError(t(failureKey(failedStatus)));
        console.error("Chat error:", err);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, currentChatbot, locale, pathname, isLoading, declinedHandoffs, geolocation.coords, t]
  );

  /** Finds the (single) request-location block in a message and applies an updater to it. */
  const updateLocationBlock = useCallback(
    (
      messageId: string,
      apply: (block: Extract<ChatBlock, { type: "request-location" }>) => ChatBlock
    ) => {
      setMessages((prev) =>
        prev.map((msg) => {
          if (msg.id !== messageId) return msg;
          return {
            ...msg,
            blocks: msg.blocks.map((block) =>
              block.type === "request-location" ? apply(block) : block
            ),
          };
        })
      );
    },
    []
  );

  const confirmLocationRequest = useCallback(
    (messageId: string) => {
      pendingLocationMessageIdRef.current = messageId;
      track("chat_location_requested", { chatbot: currentChatbot });
      geolocation.request();
    },
    [currentChatbot, geolocation]
  );

  const denyLocationRequest = useCallback(
    (messageId: string) => {
      updateLocationBlock(messageId, (block) => ({ ...block, status: "denied" }));
      track("chat_location_declined", { chatbot: currentChatbot });
    },
    [currentChatbot, updateLocationBlock]
  );

  // Reacts to the browser's own permission result once confirmLocationRequest
  // has fired it. A granted position re-sends the conversation's next turn
  // automatically (as a normal, visible user message) so the model can retry
  // searchPlaces now that coordinates exist — nothing here fabricates a
  // hidden message or calls the tool directly.
  useEffect(() => {
    const messageId = pendingLocationMessageIdRef.current;
    if (!messageId || geolocation.status === "locating" || geolocation.status === "idle") return;

    pendingLocationMessageIdRef.current = null;

    if (geolocation.status === "granted") {
      updateLocationBlock(messageId, (block) => ({ ...block, status: "granted" }));
      sendMessage(t("useMyLocation"));
    } else {
      updateLocationBlock(messageId, (block) => ({ ...block, status: "denied" }));
    }
    // sendMessage is intentionally omitted: including it would re-run this
    // effect (and risk a duplicate send) on every keystroke-driven identity
    // change. geolocation.status is the only signal this effect should react to.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geolocation.status, updateLocationBlock]);

  /** Finds the (single) handoff block in a message and applies an updater to it. */
  const updateHandoffBlock = useCallback(
    (
      messageId: string,
      apply: (block: Extract<ChatBlock, { type: "handoff-to-specialized-agent" }>) => ChatBlock
    ) => {
      setMessages((prev) =>
        prev.map((msg) => {
          if (msg.id !== messageId) return msg;
          return {
            ...msg,
            blocks: msg.blocks.map((block) =>
              block.type === "handoff-to-specialized-agent" ? apply(block) : block
            ),
          };
        })
      );
    },
    []
  );

  const confirmHandoff = useCallback(
    (messageId: string) => {
      const message = messages.find((m) => m.id === messageId);
      const handoff = message?.blocks.find(
        (b): b is Extract<ChatBlock, { type: "handoff-to-specialized-agent" }> =>
          b.type === "handoff-to-specialized-agent"
      );
      if (!handoff) return;

      updateHandoffBlock(messageId, (block) => ({ ...block, status: "confirmed" }));
      track("chat_handoff", { from: currentChatbot, to: handoff.chatbot });

      setPendingMessage(handoff.chatbot, t("continuing", { reason: handoff.reason }));

      const targetPath = assistants.find((a) => a.chatbot === handoff.chatbot)?.chatPath;
      if (!targetPath) return;
      // The persona changes with the page, not here: switching it now would save
      // this thread over the one the reader already has with the specialist.
      router.push(targetPath);
    },
    [messages, currentChatbot, router, updateHandoffBlock, t]
  );

  const denyHandoff = useCallback(
    (messageId: string) => {
      const message = messages.find((m) => m.id === messageId);
      const handoff = message?.blocks.find(
        (b): b is Extract<ChatBlock, { type: "handoff-to-specialized-agent" }> =>
          b.type === "handoff-to-specialized-agent"
      );
      if (!handoff) return;

      updateHandoffBlock(messageId, (block) => ({ ...block, status: "declined" }));
      track("chat_handoff_declined", { from: currentChatbot, to: handoff.chatbot });
      setDeclinedHandoffs(addDeclinedHandoff(handoff.chatbot));
    },
    [messages, currentChatbot, updateHandoffBlock]
  );

  const clearMessages = useCallback(() => {
    abortControllerRef.current?.abort();
    saveStoredMessages(currentChatbot, []);
    setMessages([]);
    setError(null);
  }, [currentChatbot]);

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) track("chat_open", { chatbot: currentChatbot });
      return next;
    });
  }, [currentChatbot]);

  const trackedSetIsOpen = useCallback(
    (open: boolean) => {
      if (open) track("chat_open", { chatbot: currentChatbot });
      setIsOpen(open);
    },
    [currentChatbot]
  );

  return {
    messages,
    restored,
    isLoading,
    error,
    currentChatbot,
    chatbotConfig: CHATBOT_CONFIG[currentChatbot],
    isOpen,
    sendMessage,
    clearMessages,
    toggleOpen,
    setIsOpen: trackedSetIsOpen,
    confirmHandoff,
    denyHandoff,
    confirmLocationRequest,
    denyLocationRequest,
  };
}
