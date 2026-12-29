"use client";

// Keep draft messages out of the URL when handing off to a chat.
import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { track } from "@vercel/analytics";
import { ArrowUpIcon } from "@phosphor-icons/react/dist/ssr";

import type { ChatbotType } from "@/chatbot/types";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { setPendingMessage } from "./chat-seed";

interface ChatLaunchBoxProps {
  chatbot: ChatbotType;
  /** Where the conversation continues, e.g. "/chat/housing" */
  chatPath: string;
  placeholder: string;
  /** Accessible name for the send button */
  submitLabel: string;
  /** `lg` is the homepage hero; `default` sits inside an assistant panel */
  size?: "default" | "lg";
  className?: string;
}

export function ChatLaunchBox({
  chatbot,
  chatPath,
  placeholder,
  submitLabel,
  size = "default",
  className,
}: ChatLaunchBoxProps) {
  const router = useRouter();

  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const canSend = value.trim().length > 0;

  /* Grow with the content instead of scrolling: a pasted listing should be
     visibly received, not hidden behind a one-line window. */
  const resize = (next: string) => {
    setValue(next);
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${ta.scrollHeight}px`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;

    track("chat_launch", { chatbot, length: trimmed.length });
    setPendingMessage(chatbot, trimmed);
    router.push(chatPath);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as FormEvent);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cn("relative w-full", className)}>
      <div className={cn("atlas-composer", size === "lg" ? "pl-5" : "pl-4")}>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => resize(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={1}
          aria-label={placeholder}
          style={{ maxHeight: "12rem" }}
          className={cn(
            "w-full flex-1 resize-none self-center overflow-y-auto bg-transparent py-2.5 text-zinc-900 outline-none scrollbar-hide [scrollbar-width:none] [&::-webkit-scrollbar]:hidden placeholder:truncate placeholder:text-zinc-400",
            size === "lg" ? "text-base sm:text-[17px]" : "text-base"
          )}
        />
        <button
          type="submit"
          disabled={!canSend}
          aria-label={submitLabel}
          className={cn(
            "flex shrink-0 items-center justify-center rounded-full transition-colors duration-200",
            size === "lg" ? "h-11 w-11" : "h-10 w-10",
            canSend
              ? "cursor-pointer bg-zellige text-white"
              : "cursor-not-allowed bg-muted text-zinc-400"
          )}
        >
          <ArrowUpIcon className={size === "lg" ? "h-5 w-5" : "h-[18px] w-[18px]"} />
        </button>
      </div>
    </form>
  );
}

export default ChatLaunchBox;
