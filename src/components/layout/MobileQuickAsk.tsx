"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUp, ArrowUpRight, Loader2, X } from "lucide-react";

import { CHATBOT_CONFIG, type ChatbotType } from "@/chatbot/types";
import { useChatbot } from "@/chatbot/use-chatbot";
import { ASSISTANT_ACCENTS } from "@/components/chatbot/chat-themes";
import { ChatBlocks } from "@/components/chatbot/blocks";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const HELPERS: readonly { id: ChatbotType; href: string }[] = [
  { id: "zellija", href: "/chat" },
  { id: "riad", href: "/chat/housing" },
  { id: "dalilah", href: "/bureaucracy/chat" },
  { id: "ilham", href: "/academic/chat" },
  { id: "loubna", href: "/healthcare/chat" },
];

const QUICK_PROMPT_KEYS = ["anmeldung", "housing", "permit"] as const;

function QuickAskThread({
  bot,
  locale,
  onClose,
  onSelectBot,
}: {
  bot: ChatbotType;
  locale: string;
  onClose: () => void;
  onSelectBot: (next: ChatbotType) => void;
}) {
  const t = useTranslations("chatbot");
  const tm = useTranslations("mobile");
  const {
    messages,
    isLoading,
    error,
    chatbotConfig,
    sendMessage,
    confirmHandoff,
    denyHandoff,
    confirmLocationRequest,
    denyLocationRequest,
  } = useChatbot({ initialChatbot: bot });

  const [input, setInput] = useState("");
  const [keyboardOffset, setKeyboardOffset] = useState(0);
  const [showHelpers, setShowHelpers] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const accent = ASSISTANT_ACCENTS[bot];
  const fullChatHref = HELPERS.find((h) => h.id === bot)?.href ?? "/chat";

  useEffect(() => {
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    const vv = window.visualViewport;
    const syncKeyboard = () => {
      if (!vv) return;
      const offset = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      setKeyboardOffset(offset);
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    vv?.addEventListener("resize", syncKeyboard);
    vv?.addEventListener("scroll", syncKeyboard);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      vv?.removeEventListener("resize", syncKeyboard);
      vv?.removeEventListener("scroll", syncKeyboard);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length, isLoading]);

  const submit = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;
    setInput("");
    void sendMessage(trimmed);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    submit(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  };

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-[70] bg-foreground/30 transition-opacity md:hidden"
      />
      <section
        role="dialog"
        aria-modal="true"
        lang={locale}
        aria-label={chatbotConfig.name}
        style={
          {
            bottom: `${keyboardOffset}px`,
            "--bubble-acc": accent.varAcc,
          } as CSSProperties
        }
        className="fixed inset-x-0 z-[80] flex max-h-[82dvh] flex-col rounded-t-[1.5rem] border-t border-border bg-ground shadow-[0_-16px_40px_-14px_rgb(17_36_69/26%)] transition-[bottom] duration-200 ease-out md:hidden"
      >
        <div className="flex items-center justify-between gap-2 border-b border-border px-4 pb-2.5 pt-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className={cn(
                "relative block size-9 shrink-0 overflow-hidden rounded-full ring-2",
                accent.ring
              )}
            >
              <Image src={chatbotConfig.avatar} alt="" fill sizes="36px" className="object-cover" />
            </span>
            <div className="min-w-0">
              <div className="truncate font-display text-sm font-bold leading-tight text-foreground">
                {chatbotConfig.name}
              </div>
              <Link
                href={fullChatHref}
                onClick={onClose}
                className="inline-flex items-center gap-1 text-xs font-semibold text-zellige hover:underline"
              >
                {tm("openFullChat")}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowHelpers((current) => !current)}
              aria-expanded={showHelpers}
              className={cn(
                "min-h-9 rounded-full px-3 text-xs font-semibold transition-colors",
                accent.tint,
                accent.acc
              )}
            >
              {tm("switchHelper")}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("ui.close")}
              className="grid size-9 place-items-center rounded-full bg-muted text-zinc-600 transition-colors active:bg-zinc-200"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {showHelpers && (
          <div className="flex gap-1.5 overflow-x-auto border-b border-border bg-card px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {HELPERS.map(({ id }) => {
              const cfg = CHATBOT_CONFIG[id];
              const helperAccent = ASSISTANT_ACCENTS[id];
              const selected = id === bot;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    onSelectBot(id);
                    setShowHelpers(false);
                  }}
                  className={cn(
                    "min-h-9 shrink-0 rounded-full border px-3 text-xs font-semibold transition-colors",
                    selected
                      ? cn("border-current", helperAccent.tint, helperAccent.acc)
                      : "border-border bg-ground text-zinc-700"
                  )}
                >
                  {cfg.name}
                </button>
              );
            })}
          </div>
        )}

        <div
          ref={listRef}
          className="min-h-[11rem] flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-4 py-3 text-sm"
        >
          {messages.length === 0 ? (
            <div className={cn("max-w-[90%] rounded-2xl rounded-tl-md px-3.5 py-2.5", accent.tint)}>
              <p className="text-sm leading-relaxed text-foreground">{t(`welcome.${bot}`)}</p>
            </div>
          ) : (
            messages.map((message) => {
              const isUser = message.role === "user";
              return (
                <div
                  key={message.id}
                  className={cn("flex", isUser ? "justify-end" : "justify-start")}
                >
                  <div
                    className={cn(
                      "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                      isUser
                        ? "rounded-br-sm bg-foreground text-background"
                        : "tadelakt-assistant rounded-bl-sm text-foreground"
                    )}
                  >
                    <ChatBlocks
                      blocks={message.blocks}
                      messageId={message.id}
                      linkClass={
                        isUser
                          ? "underline underline-offset-2"
                          : cn("underline underline-offset-2", accent.acc)
                      }
                      isUser={isUser}
                      accent={accent}
                      onConfirmHandoff={() => confirmHandoff(message.id)}
                      onDenyHandoff={() => denyHandoff(message.id)}
                      onConfirmLocationRequest={() => confirmLocationRequest(message.id)}
                      onDenyLocationRequest={() => denyLocationRequest(message.id)}
                      onSelectSuggestion={(suggestion) => submit(suggestion)}
                    />
                  </div>
                </div>
              );
            })
          )}
          {isLoading && (
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
              <span>{t("ui.thinking")}</span>
            </div>
          )}
          {error && (
            <p
              role="alert"
              className="rounded-xl bg-tint-bloom px-3 py-2 text-xs font-semibold text-bloom"
            >
              {error}
            </p>
          )}
        </div>

        {/* Apple HIG Input Accessory Strip right above the keyboard-docked composer */}
        <div className="flex gap-1.5 overflow-x-auto border-t border-border bg-card/90 px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {QUICK_PROMPT_KEYS.map((key) => {
            const prompt = tm(`quickPrompts.${key}`);
            return (
              <button
                key={key}
                type="button"
                disabled={isLoading}
                onClick={() => submit(prompt)}
                className="min-h-9 shrink-0 rounded-full border border-border bg-ground px-3 text-xs font-semibold text-foreground transition-colors active:border-zellige active:bg-zellige-soft active:text-zellige disabled:opacity-50"
              >
                {prompt}
              </button>
            );
          })}
        </div>

        {/* Keyboard-docked composer bar */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-border bg-card px-3 pt-2"
          style={{
            paddingBottom:
              keyboardOffset > 0 ? "0.5rem" : "max(0.65rem, env(safe-area-inset-bottom, 0px))",
          }}
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            enterKeyHint="send"
            placeholder={tm("askPlaceholder")}
            aria-label={t("ui.messageInput")}
            className="h-11 min-w-0 flex-1 rounded-full border border-border bg-ground px-4 text-base text-foreground placeholder:text-zinc-500 outline-none focus:border-zellige"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            aria-label={t("send")}
            className={cn(
              "grid size-11 shrink-0 place-items-center rounded-full transition-transform active:scale-95",
              input.trim() && !isLoading ? cn("text-white", accent.accBg) : "bg-muted text-zinc-400"
            )}
          >
            {isLoading ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <ArrowUp className="size-5" aria-hidden="true" />
            )}
          </button>
        </form>
      </section>
    </>
  );
}

export function MobileQuickAsk({
  locale,
  initialBot,
  onClose,
}: {
  locale: string;
  initialBot: ChatbotType;
  onClose: () => void;
}) {
  const [selectedBot, setSelectedBot] = useState<ChatbotType>(initialBot);

  return (
    <QuickAskThread
      key={selectedBot}
      bot={selectedBot}
      locale={locale}
      onClose={onClose}
      onSelectBot={setSelectedBot}
    />
  );
}
