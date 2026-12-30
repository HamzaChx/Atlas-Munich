"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { track } from "@vercel/analytics";
import { readUIMessageStream } from "ai";
import { ArrowUpRight, ChevronLeft, CornerDownRight } from "lucide-react";

import { toUIMessageChunkStream } from "@/chatbot/response-stream";
import { ChatMarkdown } from "@/components/chatbot/markdown";
import { GuideFreshness } from "@/components/shared/GuideFreshness";
import { Link } from "@/i18n/navigation";
import type { GuideAskSlug, GuideSlipContext } from "@/lib/guide-ask";
import type { ExplorerGuide } from "@/lib/guide-tree-server";
import type { GuideDocument } from "@/types";

import styles from "./neighborhood.module.css";

export function GuideReplySlip({
  guide,
  slug,
  items,
  ticks,
  placement,
  title,
  close,
}: {
  guide: ExplorerGuide;
  slug: GuideAskSlug;
  items: GuideDocument[];
  ticks: ReadonlySet<string>;
  placement: "map" | "route";
  title: string;
  close(): void;
}) {
  const locale = useLocale();
  const t = useTranslations("neighborhood.slip");
  const chat = useTranslations("chatbot.ui");
  const id = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const slip = useRef<HTMLElement>(null);
  const answerHeading = useRef<HTMLHeadingElement>(null);
  const questionInput = useRef<HTMLTextAreaElement>(null);
  const focusReply = useRef(false);
  const request = useRef<AbortController | null>(null);
  const [question, setQuestion] = useState(() => t("starter"));
  const [shared, setShared] = useState<Set<string>>(() => new Set());
  const [reply, setReply] = useState<{ text: string; section: string | null }>();
  const [waiting, setWaiting] = useState(false);
  const [error, setError] = useState("");
  const allShared = shared.size === items.length;

  useEffect(() => {
    heading.current?.focus();
    return () => request.current?.abort();
  }, []);

  useEffect(() => {
    if (reply && focusReply.current) answerHeading.current?.focus();
    focusReply.current = false;
  }, [reply]);

  function toggleShare(itemId: string) {
    setShared((previous) => {
      const next = new Set(previous);
      if (next.has(itemId)) next.delete(itemId);
      else next.add(itemId);
      return next;
    });
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = question.trim();
    if (!content || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setError("");
    setReply(undefined);
    setWaiting(true);
    track("guide_ask_send", { guide: slug, placement });

    const guideSlip: GuideSlipContext = {
      slug,
      documents: items
        .filter(({ id }) => shared.has(id))
        .map(({ id }) => ({ id, checked: ticks.has(id) })),
    };
    let status: number | undefined;
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content }],
          chatbotType: "zellija",
          locale,
          guideSlip,
        }),
        signal: controller.signal,
      });
      status = response.status;
      if (!response.ok || !response.body) throw new Error("Reply request failed");

      let answer = "";
      const messages = readUIMessageStream({
        stream: toUIMessageChunkStream(response.body),
        terminateOnError: true,
      });
      for await (const message of messages) {
        answer = message.parts
          .flatMap((part) => (part.type === "text" ? [part.text] : []))
          .join("\n\n");
      }
      if (!answer.trim()) throw new Error("Empty reply");
      if (!controller.signal.aborted) {
        focusReply.current =
          document.activeElement === document.body ||
          Boolean(slip.current?.contains(document.activeElement));
        setReply({ text: answer, section: response.headers.get("x-atlas-guide-section") });
      }
    } catch {
      if (!controller.signal.aborted) {
        setError(
          chat(status === 429 ? "rateLimited" : status === 503 ? "unavailable" : "sendFailed")
        );
      }
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setWaiting(false);
    }
  }

  const section = guide.sections.find(({ id }) => id === reply?.section);

  return (
    <section ref={slip} className={styles.slip} aria-labelledby={id}>
      <button type="button" className={styles.slipBack} onClick={close}>
        <ChevronLeft aria-hidden="true" /> {t("back")}
      </button>
      <h3 id={id} ref={heading} tabIndex={-1}>
        {title}
      </h3>
      <form hidden={Boolean(reply)} className={styles.slipForm} onSubmit={send} aria-busy={waiting}>
        <label className={styles.slipQuestion}>
          {t("question")}
          <textarea
            ref={questionInput}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            required
            maxLength={1200}
            rows={3}
            disabled={waiting}
          />
        </label>
        {items.length > 0 && (
          <fieldset disabled={waiting} className={styles.slipSharing}>
            <legend>{t("share")}</legend>
            <p>{t("shareHint")}</p>
            <button
              type="button"
              className={styles.slipSelect}
              onClick={() => setShared(new Set(allShared ? [] : items.map(({ id }) => id)))}
            >
              {t(allShared ? "clear" : "all")}
            </button>
            {items.map(({ id, label }) => (
              <label key={id} className={styles.slipItem}>
                <input type="checkbox" checked={shared.has(id)} onChange={() => toggleShare(id)} />
                <span>
                  {label}
                  <small>{t(ticks.has(id) ? "marked" : "unmarked")}</small>
                </span>
              </label>
            ))}
          </fieldset>
        )}
        <button type="submit" className={styles.slipSend} disabled={waiting || !question.trim()}>
          <CornerDownRight aria-hidden="true" /> {t("send")}
        </button>
      </form>
      <div role="status" className={reply ? "sr-only" : styles.slipStatus}>
        {waiting ? t("waiting") : reply ? t("received") : null}
      </div>
      {error && (
        <p className={styles.slipError} role="alert">
          {error}
        </p>
      )}
      {reply && (
        <div className={styles.slipAnswer}>
          <h4 ref={answerHeading} tabIndex={-1}>
            {t("reply")}
          </h4>
          <ChatMarkdown text={reply.text} linkClass={styles.slipLink} />
          <footer className={styles.slipSources}>
            <Link href={section?.href ?? guide.href} className={styles.slipLink}>
              {section ? t("section", { title: section.title }) : chat("readGuide")}{" "}
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <GuideFreshness
              verifiedAt={guide.lastVerified}
              source={guide.primarySource}
              initial={guide.freshness}
            />
          </footer>
          <button
            type="button"
            className={styles.slipSelect}
            onClick={() => {
              setReply(undefined);
              requestAnimationFrame(() => questionInput.current?.focus());
            }}
          >
            {t("edit")}
          </button>
        </div>
      )}
    </section>
  );
}
