"use client";

// ============================================
// Atlas Munich – dedicated chat page
//
// One floating plaster panel per assistant: tint header, tinted assistant
// bubbles, ink user bubbles, solid accent send button. Flat surfaces only,
// no gradients or blurs, same grammar as the rest of the site.
// ============================================

import {
  Suspense,
  ViewTransition,
  startTransition,
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
  type ChangeEvent,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import { track } from "@vercel/analytics";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useChatbot, blocksToText } from "@/chatbot/use-chatbot";
import type { ChatAttachmentInput, ChatBlock, ChatMessageTrace } from "@/chatbot/types";
import { attachmentErrorKey, prepareChatAttachment } from "@/chatbot/client-attachments";
import { cn } from "@/lib/utils";
import { guideAskPlacement, isGuideAskSlug } from "@/lib/guide-ask";
import { takeGuideSearchDraft, takePendingMessage } from "./chat-seed";
import { LandingContext, type LandingBridge } from "./landing-context";
import {
  Send,
  Loader2,
  ArrowLeft,
  ArrowDown,
  ArrowUpRight,
  AlertCircle,
  Copy,
  Check,
  Trash2,
  HelpCircle,
  BookOpen,
  Flag,
  Paperclip,
  Mic,
  Square,
  X,
  FileText,
} from "lucide-react";
import { ChatBlocks } from "./blocks";
import { MoroccanStar } from "./MoroccanStar";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { BottomSheet, BottomSheetContent } from "@/components/ui/bottom-sheet";
import { resourcesFor } from "@/data/assistant-resources";
import {
  ASSISTANT_ACCENTS,
  type AssistantAccent,
  type DedicatedChatTheme,
  CHAT_THEMES,
} from "./chat-themes";

// Re-exported so existing consumers keep their import paths
export type { DedicatedChatTheme };
export { CHAT_THEMES };

/* ------------------------------------------------------------------ */
/*  Message row                                                        */
/* ------------------------------------------------------------------ */

function formatTimestamp(date: Date, locale: string): string {
  return date.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
}

function ChatBubble({
  blocks,
  messageId,
  isUser,
  assistantName,
  avatar,
  accent,
  timestamp,
  showAvatar,
  streaming = false,
  statusLabel,
  trace,
  attachmentNames,
  onConfirmHandoff,
  onDenyHandoff,
  onConfirmLocationRequest,
  onDenyLocationRequest,
  onSelectSuggestion,
}: {
  blocks: ChatBlock[];
  messageId: string;
  isUser: boolean;
  assistantName: string;
  avatar: string;
  accent: AssistantAccent;
  timestamp: Date;
  /** False for continuation messages in a consecutive run from the same sender */
  showAvatar: boolean;
  /** True while the answer is still arriving */
  streaming?: boolean;
  statusLabel?: string;
  trace?: ChatMessageTrace;
  attachmentNames?: string[];
  onConfirmHandoff: (messageId: string) => void;
  onDenyHandoff: (messageId: string) => void;
  onConfirmLocationRequest: (messageId: string) => void;
  onDenyLocationRequest: (messageId: string) => void;
  onSelectSuggestion: (suggestion: string) => void;
}) {
  const t = useTranslations("chatbot.ui");
  const locale = useLocale();
  const [copied, setCopied] = useState(false);
  const [reported, setReported] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(blocksToText(blocks));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [blocks]);

  const handleReport = useCallback(async () => {
    if (!trace?.traceId || reported) return;
    setReported(true);
    try {
      await fetch("/api/ask/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ traceId: trace.traceId, rating: "down", reason: "user-reported" }),
      });
    } catch {
      // Best-effort privacy-safe feedback.
    }
  }, [trace, reported]);

  return (
    <div className={cn("group flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}>
      {!isUser && (
        <span className="mt-1 h-8 w-8 flex-shrink-0">
          {showAvatar && (
            <span
              className={cn(
                "relative block h-8 w-8 overflow-hidden rounded-full ring-2",
                accent.ring
              )}
            >
              <Image src={avatar} alt="" fill sizes="32px" className="object-cover" />
            </span>
          )}
        </span>
      )}

      <div
        className={cn(
          "flex min-w-0 flex-col gap-1",
          isUser ? "max-w-[min(36rem,80%)] items-end" : "max-w-[min(44rem,88%)] items-start"
        )}
      >
        <div
          style={!isUser ? ({ "--bubble-acc": accent.varAcc } as CSSProperties) : undefined}
          className={cn(
            "dc-message-enter max-w-full rounded-2xl text-[15px]",
            isUser
              ? "tadelakt-user rounded-se-[4px] px-4 py-2.5"
              : "tadelakt-assistant px-4 py-3.5 text-foreground sm:px-5"
          )}
        >
          {!isUser && showAvatar && (
            <div className="mb-1.5 flex items-center gap-1.5">
              <MoroccanStar className={cn("h-3.5 w-3.5 shrink-0", accent.acc)} />
              <span className={cn("font-display text-xs font-bold tracking-tight", accent.acc)}>
                {assistantName}
              </span>
            </div>
          )}
          {isUser && attachmentNames && attachmentNames.length > 0 && (
            <div className="mb-1.5 flex flex-wrap gap-1.5">
              {attachmentNames.map((name, idx) => (
                <span
                  key={`${name}-${idx}`}
                  className="inline-flex items-center gap-1 rounded-full bg-background/15 px-2.5 py-0.5 text-[11px] font-medium"
                >
                  <FileText className="h-3 w-3" />
                  {name}
                </span>
              ))}
            </div>
          )}
          <ChatBlocks
            blocks={blocks}
            messageId={messageId}
            linkClass={isUser ? "text-background" : accent.acc}
            accent={accent}
            isUser={isUser}
            streaming={streaming}
            statusLabel={statusLabel}
            onConfirmHandoff={onConfirmHandoff}
            onDenyHandoff={onDenyHandoff}
            onConfirmLocationRequest={onConfirmLocationRequest}
            onDenyLocationRequest={onDenyLocationRequest}
            onSelectSuggestion={onSelectSuggestion}
          />
        </div>

        <div
          className={cn(
            "flex items-center gap-1 px-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100",
            isUser && "flex-row-reverse"
          )}
        >
          <span className="text-[11px] font-medium tabular-nums text-zinc-400 dark:text-zinc-500">
            {formatTimestamp(timestamp, locale)}
          </span>
          {!isUser && !streaming && (
            <>
              <button
                onClick={handleCopy}
                className={cn(
                  "flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium text-zinc-400",
                  "transition-colors hover:bg-muted hover:text-zinc-600 dark:hover:text-zinc-300"
                )}
                aria-label={t("copy")}
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copied ? t("copied") : t("copy")}
              </button>
              {trace?.traceId && (
                <button
                  onClick={handleReport}
                  disabled={reported}
                  title={t("reportLabel")}
                  className={cn(
                    "flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium text-zinc-400",
                    "transition-colors hover:bg-muted hover:text-zinc-600 disabled:cursor-default disabled:opacity-70 dark:hover:text-zinc-300"
                  )}
                  aria-label={t("reportLabel")}
                >
                  <Flag className="h-3 w-3" />
                  {reported ? t("reported") : t("report")}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function TypingIndicator({
  avatar,
  accent,
  label,
}: {
  avatar: string;
  accent: AssistantAccent;
  /** e.g. "Ilham typing…" */
  label: string;
}) {
  return (
    <div className="flex gap-3">
      <span
        className={cn(
          "relative mt-1 h-8 w-8 flex-shrink-0 overflow-hidden rounded-full ring-2",
          accent.ring
        )}
      >
        <Image src={avatar} alt="" fill sizes="32px" className="object-cover" />
      </span>
      <div
        style={{ "--bubble-acc": accent.varAcc } as CSSProperties}
        className="dc-message-enter tadelakt-assistant flex items-center gap-2.5 rounded-2xl px-4 py-3"
      >
        <div className="flex items-center gap-1.5">
          {[0, 0.15, 0.3].map((delay) => (
            <span
              key={delay}
              className={cn("dc-typing-dot h-1.5 w-1.5 rounded-full", accent.accBg)}
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </div>
        <span className="text-xs font-medium text-zinc-500">{label}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Welcome screen                                                     */
/* ------------------------------------------------------------------ */

function WelcomeScreen({
  avatar,
  name,
  tagline,
  welcomeText,
  suggestions,
  accent,
  aiBadge,
  aiDisclaimer,
  onSend,
}: {
  avatar: string;
  name: string;
  tagline: string;
  welcomeText: string;
  suggestions: string[];
  accent: AssistantAccent;
  aiBadge: string;
  aiDisclaimer: string;
  onSend: (msg: string) => void;
}) {
  return (
    <div className="dc-welcome-enter flex flex-1 flex-col items-center justify-center px-2 py-8 text-center">
      <div className="relative mb-5">
        <span className={cn("absolute -inset-3 rounded-full", accent.tint)} aria-hidden="true" />
        <Image
          src={avatar}
          alt={name}
          width={128}
          height={128}
          sizes="96px"
          preload
          className={cn("relative h-24 w-24 rounded-full object-cover ring-2", accent.ring)}
        />
      </div>

      <div className="flex items-center gap-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
          {name}
        </h1>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {aiBadge}
        </span>
      </div>
      <p className={cn("mt-1 text-sm font-semibold", accent.acc)}>{tagline}</p>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base dark:text-zinc-400">
        {welcomeText}
      </p>
      <p className="mt-2 max-w-sm text-xs leading-relaxed text-zinc-400 dark:text-zinc-500">
        {aiDisclaimer}
      </p>

      <div className="mt-8 grid w-full max-w-xl gap-2.5 sm:grid-cols-2">
        {suggestions.map((question, i) => (
          <button
            key={question}
            onClick={() => onSend(question)}
            style={{ animationDelay: `${i * 80 + 150}ms` }}
            className={cn(
              "dc-chip-stagger group/chip flex cursor-pointer items-start justify-between gap-2.5 rounded-2xl px-4 py-3 text-left text-sm text-zinc-700 dark:text-zinc-200",
              "transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0",
              accent.tint
            )}
          >
            <span className="leading-snug">{question}</span>
            <ArrowUpRight
              className={cn(
                "mt-0.5 h-4 w-4 flex-shrink-0 transition-transform duration-200 group-hover/chip:translate-x-0.5 group-hover/chip:-translate-y-0.5",
                accent.acc
              )}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

interface DedicatedChatProps {
  theme: DedicatedChatTheme;
  /** Path of the parent tool page, e.g. "/healthcare" */
  backPath: string;
  /** Replaces the whole empty state (header, welcome, composer) until the
      first message. It sends through LandingContext. */
  landing?: ReactNode;
}

/** Matches the canvas below, so the boundary costs no layout shift. */
const CANVAS = "flex flex-col h-[calc(100dvh-var(--header-h))] bg-background";

/* Reading ?q= means useSearchParams, which needs a Suspense boundary to stay
   statically prerenderable. Owning it here rather than in each of the four
   chat pages means a new assistant can't ship without one. */
export function DedicatedChat(props: DedicatedChatProps) {
  return (
    <Suspense fallback={<div className={cn(CANVAS, "overflow-hidden")} />}>
      <DedicatedChatInner {...props} />
    </Suspense>
  );
}

function DedicatedChatInner({ theme, backPath, landing }: DedicatedChatProps) {
  const {
    messages,
    restored,
    isLoading,
    error,
    chatbotConfig,
    currentChatbot,
    sendMessage,
    clearMessages,
    confirmHandoff,
    denyHandoff,
    confirmLocationRequest,
    denyLocationRequest,
  } = useChatbot({ initialChatbot: theme.chatbotType });

  const t = useTranslations("chatbot");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tGuideAsk = useTranslations("guideAsk");
  const guideParam = searchParams.get("guide");
  const from = searchParams.get("from");
  const guide = theme.chatbotType === "zellija" && isGuideAskSlug(guideParam) ? guideParam : null;
  const placement = guideAskPlacement(from);
  const searchDraft = theme.chatbotType === "zellija" && from === "search" && !guide;
  const guidePath = guide ? `/guides/${guide}` : undefined;
  const guideQuestion =
    guide && searchParams.get("draft") !== "0" ? tGuideAsk(`prompts.${guide}`) : null;
  const isContextDraft = Boolean(guideQuestion || searchDraft);
  const backHref = guide
    ? placement === "guide"
      ? `/guides/${guide}`
      : `/guides#${guide}`
    : searchDraft
      ? "/guides"
      : backPath;

  // Undefined for assistants with no outbound-resources entry (Zellija, and
  // anyone not yet live) — that absence is exactly what hides the "?" button.
  const resources = resourcesFor(currentChatbot);
  const tResources = useTranslations(resources?.namespace ?? "chatbot");
  const tLinks = useTranslations("resourceLinks");

  const [input, setInput] = useState("");
  const [attachments, setAttachments] = useState<ChatAttachmentInput[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [showScrollFab, setShowScrollFab] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // A handoff can move the conversation to another assistant, so the hue
  // follows whoever is currently answering.
  const accent = ASSISTANT_ACCENTS[currentChatbot] ?? theme;

  const taglineKey = `taglines.${currentChatbot}`;
  const translatedTagline = t(taglineKey);
  const tagline =
    translatedTagline && translatedTagline !== taglineKey
      ? translatedTagline
      : chatbotConfig.tagline;

  const scrollToBottom = useCallback(() => {
    const container = messagesContainerRef.current;
    container?.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, []);

  // Follow new messages only when the reader is already at the bottom
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    const distFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
    if (distFromBottom < 150) {
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isLoading]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    const handleScroll = () => {
      const distFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
      setShowScrollFab(distFromBottom > 200 && messages.length > 0);
    };
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [messages.length]);

  // Keep the composer visible when the virtual keyboard opens
  useEffect(() => {
    const vp = window.visualViewport;
    if (!vp) return;
    const onResize = () => {
      if (document.activeElement === inputRef.current) {
        inputRef.current?.scrollIntoView({ block: "nearest" });
      }
    };
    vp.addEventListener("resize", onResize);
    return () => vp.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const ta = inputRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${ta.scrollHeight}px`;
  }, [input]);

  useEffect(() => {
    if (guideQuestion) setInput(guideQuestion);
    else if (searchDraft) {
      const draft = takeGuideSearchDraft();
      if (draft) setInput(draft);
    }
  }, [guideQuestion, searchDraft]);

  /* Arriving with something already to say, so the visitor sees a real answer
     without typing. The latch (plus the read-once slot) keeps strict mode's
     double mount from sending twice.

     The two sources get different rules on purpose. */
  const autoSentRef = useRef(false);
  useEffect(() => {
    // Wait for the saved thread: the message continues it, or stands down for it.
    if (!restored || autoSentRef.current || isContextDraft) return;

    /* A paste handed over by a launch box is an explicit request made a
       moment ago. It sends even when a previous thread was restored — it
       appends to that conversation, which is what continuing with the same
       assistant should do. Bailing here would drop it silently and leave it
       in the slot to surface later, in some unrelated chat. */
    const pending = takePendingMessage(theme.chatbotType);
    if (pending) {
      autoSentRef.current = true;
      sendMessage(pending);
      return;
    }

    /* ?q= seeds a fresh conversation only, since it survives in the URL in a
       way a one-shot action does not. Dropping the param means neither a
       refresh nor clearing the chat can replay it. */
    const seed = searchParams.get("q")?.trim();
    if (!seed || messages.length > 0) return;

    autoSentRef.current = true;
    router.replace(pathname, { scroll: false });
    sendMessage(seed);
  }, [
    restored,
    messages.length,
    searchParams,
    pathname,
    router,
    sendMessage,
    theme.chatbotType,
    isContextDraft,
  ]);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;

    setUploadError(null);
    const remainingSlots = Math.max(0, 2 - attachments.length);
    if (remainingSlots === 0) {
      setUploadError(t("ui.tooManyFiles"));
      return;
    }

    const next: ChatAttachmentInput[] = [];
    for (const file of files.slice(0, remainingSlots)) {
      try {
        next.push(await prepareChatAttachment(file));
      } catch (err) {
        setUploadError(t(`ui.${attachmentErrorKey(err)}`));
      }
    }

    if (next.length > 0) {
      setAttachments((prev) => [...prev, ...next].slice(0, 2));
    }
  };

  const toggleRecording = async () => {
    setUploadError(null);

    if (isRecording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      return;
    }

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setUploadError(t("ui.recordingUnsupported"));
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(audioChunksRef.current, { type: recorder.mimeType || "audio/webm" });
        if (blob.size === 0) return;

        setIsTranscribing(true);
        try {
          const form = new FormData();
          form.append("audio", new File([blob], "voice-note.webm", { type: blob.type }));
          const res = await fetch("/api/ask/transcribe", { method: "POST", body: form });
          if (!res.ok) throw new Error(`Transcription failed with ${res.status}`);
          const data = (await res.json()) as { text?: string };
          if (data.text) {
            setInput((prev) => (prev.trim() ? `${prev.trim()} ${data.text}` : data.text!));
            inputRef.current?.focus();
          }
        } catch {
          setUploadError(t("ui.transcriptionFailed"));
        } finally {
          setIsTranscribing(false);
        }
      };

      recorder.start();
      setIsRecording(true);
    } catch {
      setUploadError(t("ui.microphoneDenied"));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if ((input.trim() || attachments.length > 0) && !isLoading) {
      if (isContextDraft) autoSentRef.current = true;
      if (guide && guideQuestion) track("guide_ask_send", { guide, placement });
      if (searchDraft) track("guide_ask_send", { placement: "search" });
      sendMessage(input.trim(), attachments.length > 0 ? attachments : undefined, guidePath);
      if (guide && guideQuestion) {
        router.replace(
          { pathname, query: { guide, from: placement, draft: "0" } },
          { scroll: false }
        );
      } else if (searchDraft) router.replace(pathname, { scroll: false });
      setInput("");
      setAttachments([]);
      setUploadError(null);
      if (inputRef.current) inputRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as FormEvent);
    }
  };

  const rawSuggestions = t.raw(`suggestions.${currentChatbot}`);
  const suggestions: string[] =
    rawSuggestions && typeof rawSuggestions === "object" ? Object.values(rawSuggestions) : [];

  const aiBadge = t("aiBadge");
  const aiDisclaimer = t("aiDisclaimer");
  const typingLabel = `${chatbotConfig.name} ${t("typing")}`;

  const hasMessages = messages.length > 0;
  const canSend =
    (input.trim().length > 0 || attachments.length > 0) && !isLoading && !isTranscribing;
  // Once the streaming placeholder message exists, its own bubble shows a
  // status ("Thinking…" or a named tool status) — this indicator is only for
  // the brief window before that placeholder appears, so the two never show
  // at once.
  const showTypingIndicator = isLoading && !messages.some((msg) => msg.isStreaming);

  /* Sent as a transition so the landing's composer (a <ViewTransition> of
     the same name) morphs into the docked one. Only the synchronous part of
     sendMessage (adding the reader's message) belongs to the transition; the
     stream that follows renders as it arrives. */
  const landingBridge = useMemo<LandingBridge>(
    () => ({
      send: (text) => {
        startTransition(() => {
          void sendMessage(text);
        });
      },
    }),
    [sendMessage]
  );
  const showLanding = Boolean(landing) && !hasMessages && !guide && !searchDraft;

  // The landing's textarea is gone once the thread opens, so hand focus on.
  const wasLanding = useRef(showLanding);
  useEffect(() => {
    if (wasLanding.current && !showLanding && window.matchMedia("(pointer: fine)").matches) {
      inputRef.current?.focus({ preventScroll: true });
    }
    wasLanding.current = showLanding;
  }, [showLanding]);

  const quietButton =
    "flex h-9 w-9 flex-shrink-0 cursor-pointer items-center justify-center rounded-full bg-card/70 text-zinc-600 transition-colors hover:bg-card dark:text-zinc-300";

  return (
    <>
      {/* Full-height edge-to-edge agentic canvas */}
      <div className={cn("ask-classic relative overflow-hidden", CANVAS)}>
        {showLanding ? (
          <LandingContext.Provider value={landingBridge}>
            <div className="ask-landing min-h-0 flex-1 overflow-y-auto scrollbar-hide [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {landing}
            </div>
          </LandingContext.Provider>
        ) : (
          <>
            {/* ---- Header ---- */}
            <header
              className={cn(
                "absolute inset-x-0 top-0 z-10 backdrop-blur-2xl bg-background/80 border-b border-border/70"
              )}
            >
              <div className="mx-auto w-full max-w-3xl flex flex-shrink-0 items-center gap-3 px-4 py-3">
                <Link
                  href={backHref}
                  className={quietButton}
                  aria-label={
                    guide
                      ? tGuideAsk(placement === "guide" ? "backGuide" : "backMap")
                      : t("ui.back")
                  }
                >
                  <ArrowLeft className="h-[18px] w-[18px]" />
                </Link>

                <div className="relative flex-shrink-0">
                  <Image
                    src={chatbotConfig.avatar}
                    alt={chatbotConfig.name}
                    width={80}
                    height={80}
                    sizes="40px"
                    preload
                    className={cn("h-10 w-10 rounded-full object-cover ring-2", accent.ring)}
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-card">
                    <span className="dc-online-pulse h-2 w-2 rounded-full bg-acc-green" />
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate font-display text-[15px] font-bold leading-tight text-zinc-900 sm:text-base dark:text-zinc-50">
                      {chatbotConfig.name}
                    </p>
                    <span className="flex-shrink-0 rounded-full bg-card/70 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                      {aiBadge}
                    </span>
                  </div>
                  <p className={cn("truncate text-[11px] font-medium sm:text-xs", accent.acc)}>
                    {tagline}
                  </p>
                </div>

                {resources && (
                  <button
                    onClick={() => setInfoOpen(true)}
                    className={quietButton}
                    title={t("ui.about", { name: chatbotConfig.name })}
                    aria-label={t("ui.about", { name: chatbotConfig.name })}
                  >
                    <HelpCircle className="h-4 w-4" />
                  </button>
                )}

                {currentChatbot === "zellija" && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link
                        href="/guides"
                        className={quietButton}
                        aria-label={t("browseGuidesCue")}
                      >
                        <BookOpen className="h-4 w-4" />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>{t("browseGuidesCue")}</TooltipContent>
                  </Tooltip>
                )}

                <button
                  onClick={clearMessages}
                  className={cn(
                    quietButton,
                    "group hover:bg-tint-terra hover:text-acc-terra dark:hover:bg-tint-terra dark:hover:text-acc-terra"
                  )}
                  title={t("ui.clear")}
                  aria-label={t("ui.clear")}
                >
                  <Trash2 className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                </button>
              </div>
            </header>

            {resources && (
              <BottomSheet open={infoOpen} onOpenChange={setInfoOpen}>
                <BottomSheetContent title={chatbotConfig.name} description={tagline}>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {tResources("intro")}
                  </p>

                  <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                    {tResources(`${resources.linksKey}.title`)}
                  </p>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    {tResources(`${resources.linksKey}.subtitle`)}
                  </p>

                  <div className="mb-2 mt-4 divide-y divide-border overflow-hidden rounded-2xl bg-muted/40">
                    {resources.links.map((link) => {
                      const LinkIcon = link.icon;
                      return (
                        <a
                          key={link.name}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted"
                        >
                          <span
                            className={cn(
                              "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl",
                              accent.tint,
                              accent.acc
                            )}
                          >
                            <LinkIcon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                              {link.name}
                            </p>
                            <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                              {tLinks(link.labelKey)}
                            </p>
                          </div>
                          <ArrowUpRight
                            className={cn(
                              "h-4 w-4 flex-shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                              accent.accHover
                            )}
                          />
                        </a>
                      );
                    })}
                  </div>
                </BottomSheetContent>
              </BottomSheet>
            )}

            {/* ---- Messages ---- */}
            <div
              ref={messagesContainerRef}
              className="relative min-h-0 flex-1 overflow-y-auto scrollbar-hide [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="log"
              aria-live="polite"
              aria-label={t("ui.chatMessages")}
            >
              <div
                className={cn(
                  "mx-auto w-full max-w-3xl px-4 sm:px-6 pt-24 pb-40",
                  hasMessages ? "space-y-5" : "flex min-h-full flex-col"
                )}
              >
                {!hasMessages && !isContextDraft && (
                  <WelcomeScreen
                    avatar={chatbotConfig.avatar}
                    name={chatbotConfig.name}
                    tagline={tagline}
                    welcomeText={t(`welcome.${currentChatbot}`)}
                    suggestions={suggestions}
                    accent={accent}
                    aiBadge={aiBadge}
                    aiDisclaimer={aiDisclaimer}
                    onSend={sendMessage}
                  />
                )}

                {messages.map((msg, i) => (
                  <ChatBubble
                    key={msg.id}
                    blocks={msg.blocks}
                    messageId={msg.id}
                    isUser={msg.role === "user"}
                    assistantName={chatbotConfig.name}
                    avatar={chatbotConfig.avatar}
                    accent={accent}
                    timestamp={msg.timestamp}
                    showAvatar={i === 0 || messages[i - 1].role !== msg.role}
                    streaming={msg.isStreaming}
                    statusLabel={msg.statusLabel}
                    trace={msg.trace}
                    attachmentNames={msg.attachmentNames}
                    onConfirmHandoff={confirmHandoff}
                    onDenyHandoff={denyHandoff}
                    onConfirmLocationRequest={confirmLocationRequest}
                    onDenyLocationRequest={denyLocationRequest}
                    onSelectSuggestion={(text) => sendMessage(text, undefined, guidePath)}
                  />
                ))}

                {showTypingIndicator && (
                  <TypingIndicator
                    avatar={chatbotConfig.avatar}
                    accent={accent}
                    label={typingLabel}
                  />
                )}

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-2xl bg-tint-terra px-4 py-3 text-sm text-acc-terra"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {showScrollFab && (
                <button
                  onClick={scrollToBottom}
                  className="dc-scroll-fab-enter absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 cursor-pointer items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background shadow-[0_8px_24px_-8px_rgb(0_0_0/0.4)]"
                  aria-label={t("ui.scrollToLatest")}
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                  {t("ui.latest")}
                </button>
              )}
            </div>

            {/* ---- Composer ---- */}
            <form
              onSubmit={handleSubmit}
              className="absolute inset-x-0 bottom-0 z-10 flex-shrink-0 px-3 py-4 sm:px-6 sm:py-6 pt-12 bg-gradient-to-t from-background via-background/95 to-transparent pointer-events-none"
              style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}
            >
              <ViewTransition name="chat-composer">
                <div className="mx-auto max-w-3xl pointer-events-auto">
                  {guide && (
                    <Link
                      href={`/guides/${guide}`}
                      className="mb-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-semibold text-zellige hover:underline"
                    >
                      <BookOpen className="size-3.5" aria-hidden="true" />
                      {tGuideAsk("context")}
                    </Link>
                  )}
                  {attachments.length > 0 && (
                    <div className="mb-2 flex flex-wrap gap-1.5 px-1">
                      {attachments.map((att, idx) => (
                        <span
                          key={`${att.name ?? att.mediaType}-${idx}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-200"
                        >
                          <FileText className="h-3.5 w-3.5 text-zinc-400" />
                          <span className="max-w-[12rem] truncate">
                            {att.name || att.mediaType}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setAttachments((prev) => prev.filter((_, i) => i !== idx))
                            }
                            aria-label={t("ui.removeAttachment")}
                            className="cursor-pointer rounded-full p-0.5 text-zinc-400 hover:bg-muted hover:text-zinc-700 dark:hover:text-zinc-200"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  {uploadError && (
                    <p className="mb-2 px-2 text-xs font-medium text-acc-terra">{uploadError}</p>
                  )}

                  <div className="flex items-end gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,application/pdf"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isLoading || attachments.length >= 2}
                      title={t("ui.attachHint")}
                      aria-label={t("ui.attach")}
                      className={cn(
                        "flex h-11 w-11 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border border-border/50 bg-card/80 text-zinc-500 transition-colors hover:bg-muted hover:text-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:text-zinc-400 dark:hover:text-zinc-100",
                        accent.focus
                      )}
                    >
                      <Paperclip className="h-[18px] w-[18px]" />
                    </button>

                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder={isTranscribing ? t("ui.transcribing") : t("typeMessage")}
                      rows={1}
                      aria-label={t("ui.messageInput")}
                      style={{ maxHeight: "min(30dvh, 300px)" }}
                      className={cn(
                        "w-full flex-1 resize-none overflow-y-auto scrollbar-hide [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-3xl border border-border/50 bg-card/80 backdrop-blur-md px-5 py-3 shadow-sm",
                        // 16px on phones: iOS zooms the whole page in on focus for
                        // anything smaller, and never zooms back out.
                        "text-base text-zinc-900 placeholder:text-zinc-400 sm:text-[14px] dark:text-zinc-50 dark:placeholder:text-zinc-500",
                        "outline-none transition-all duration-200 hover:bg-card/90",
                        accent.focus
                      )}
                    />

                    <button
                      type="button"
                      onClick={toggleRecording}
                      disabled={isLoading || isTranscribing}
                      title={t(isRecording ? "ui.stopRecording" : "ui.recordHint")}
                      aria-label={t(isRecording ? "ui.stopRecording" : "ui.record")}
                      className={cn(
                        "flex h-11 w-11 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                        isRecording
                          ? "border-acc-terra bg-tint-terra text-acc-terra"
                          : "border-border/50 bg-card/80 text-zinc-500 hover:bg-muted hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100",
                        accent.focus
                      )}
                    >
                      {isTranscribing ? (
                        <Loader2 className="h-[18px] w-[18px] animate-spin" />
                      ) : isRecording ? (
                        <Square className="h-4 w-4 fill-current" />
                      ) : (
                        <Mic className="h-[18px] w-[18px]" />
                      )}
                    </button>

                    <button
                      type="submit"
                      disabled={!canSend}
                      aria-label={t("send")}
                      className={cn(
                        "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full transition-all duration-200",
                        canSend
                          ? cn(
                              "cursor-pointer text-card hover:scale-105 active:scale-95",
                              accent.accBg
                            )
                          : "cursor-not-allowed bg-muted text-zinc-400 dark:text-zinc-500"
                      )}
                    >
                      {isLoading ? (
                        <Loader2 className="h-[18px] w-[18px] animate-spin" />
                      ) : (
                        <Send className="h-[18px] w-[18px]" />
                      )}
                    </button>
                  </div>
                </div>
              </ViewTransition>

              <p className="mt-3 text-center text-[11px] text-zinc-400 dark:text-zinc-500 pointer-events-auto">
                {aiDisclaimer}
              </p>
              <p className="mt-1 hidden text-center text-[11px] text-zinc-400 sm:block dark:text-zinc-500 pointer-events-auto">
                {t.rich("ui.enterHint", {
                  kbd: (chunks) => (
                    <kbd className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:text-zinc-300">
                      {chunks}
                    </kbd>
                  ),
                })}
              </p>
            </form>
          </>
        )}
      </div>
    </>
  );
}

export default DedicatedChat;
