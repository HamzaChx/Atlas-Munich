"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  PauseIcon,
  PlayIcon,
} from "@phosphor-icons/react";
import { edition, type EditionItem } from "@/data/resident-edition";
import { editionPhotos } from "@/data/resident-edition-photos";
import { Link } from "@/i18n/navigation";
import styles from "./edition-stories.module.css";

const fullEdition = edition.sections.flatMap(({ id, title, items }) =>
  (items as readonly EditionItem[]).map((story) => ({ chapter: id, title, story }))
);
const homeStoryIds = new Set<string>([
  edition.lead.id,
  ...edition.headlines.filter(({ section }) => section !== "news").map(({ item }) => item.id),
]);
const homeStories = fullEdition.filter(({ story }) => homeStoryIds.has(story.id));
const accent = {
  news: "bg-[#cee1f7] text-[#173c6d]",
  events: "bg-[#daebdd] text-[#235240]",
  students: "bg-[#eadcf3] text-[#58316a]",
};

export function EditionStories({ preview = false }: { preview?: boolean }) {
  const frames = preview ? homeStories : fullEdition;
  const [index, setIndex] = useState(0);
  const viewer = useRef<HTMLElement>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [visible, setVisible] = useState(false);
  const [readingLink, setReadingLink] = useState(false);
  const [foreground, setForeground] = useState(true);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [playOverride, setPlayOverride] = useState<boolean | null>(null);
  const playing = playOverride ?? motionAllowed;
  const advancing = playing && visible && foreground && !dragging && !readingLink;
  const { chapter, title, story } = frames[index];
  const photo = editionPhotos[story.id];

  useEffect(() => {
    const root = viewer.current;
    if (!root) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionAllowed(!motion.matches);
    const updateForeground = () => setForeground(document.visibilityState === "visible");
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.3),
      {
        threshold: 0.3,
      }
    );
    updateMotion();
    updateForeground();
    observer.observe(root);
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateForeground);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateForeground);
    };
  }, []);

  useEffect(() => {
    if (preview) return;
    function showLinkedStory() {
      const hash = window.location.hash.slice(1);
      const match = frames.findIndex((frame) => frame.story.id === hash || frame.chapter === hash);
      if (match >= 0) setIndex(match);
    }
    showLinkedStory();
    window.addEventListener("hashchange", showLinkedStory);
    return () => window.removeEventListener("hashchange", showLinkedStory);
  }, [frames, preview]);

  function goTo(next: number) {
    if (next < 0 || next >= frames.length || next === index) return;
    setIndex(next);
    if (!preview)
      window.history.replaceState(window.history.state, "", "#" + frames[next].story.id);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + (event.key === "ArrowLeft" ? -1 : 1));
    }
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest("a, button"))
      return;
    gesture.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function clearGesture() {
    gesture.current = null;
    setDragging(false);
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    const start = gesture.current;
    clearGesture();
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      goTo(index + (dx < 0 ? 1 : -1));
    }
  }

  return (
    <section
      ref={viewer}
      aria-label={preview ? "Weekly story preview" : "Weekly story viewer"}
      onKeyDown={onKeyDown}
      onFocus={(event) => setReadingLink((event.target as Element).matches("a"))}
      onBlur={() => setReadingLink(false)}
      tabIndex={0}
      className="relative"
    >
      {!preview &&
        edition.sections.map(({ id }) => (
          <span key={id} id={id} aria-hidden="true" className="absolute top-0 scroll-mt-24" />
        ))}
      {!preview &&
        frames.map(({ story: item }) => (
          <span
            key={item.id}
            id={item.id}
            aria-hidden="true"
            className="absolute top-0 scroll-mt-24"
          />
        ))}
      <nav aria-label="Edition sections" className="mb-3 flex flex-wrap gap-2">
        {edition.sections.map(({ id, title: label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === chapter}
            onClick={() => goTo(frames.findIndex((frame) => frame.chapter === id))}
            className={
              "inline-flex min-h-11 items-center rounded-full border border-transparent px-3 text-sm font-bold hover:border-current motion-safe:transition-colors sm:px-4 " +
              (id === chapter ? accent[id] : "text-zinc-700")
            }
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="overflow-hidden rounded-3xl border border-[#d6d3ca] bg-[#fffdf8] lg:grid lg:grid-cols-[1.25fr_1fr]">
        <figure
          className={
            "relative isolate min-h-[15rem] touch-pan-y cursor-grab select-none overflow-hidden bg-[#142748] active:cursor-grabbing sm:min-h-[22rem] " +
            (preview ? "lg:min-h-[24rem]" : "lg:min-h-[33rem]")
          }
          onPointerDown={onPointerDown}
          onPointerCancel={clearGesture}
          onLostPointerCapture={clearGesture}
          onPointerUp={onPointerUp}
        >
          {photo && (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              draggable={false}
              fill
              sizes="(min-width: 1024px) 57vw, 100vw"
              loading="eager"
              className="object-cover motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300"
            />
          )}
          <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent px-3 pb-7 sm:px-5">
            <div role="group" aria-label="Go to story" className="flex items-center gap-1">
              {frames.map(({ story: item }, position) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.title}
                  aria-current={position === index ? "step" : undefined}
                  onClick={() => goTo(position)}
                  className="group flex min-h-11 min-w-0 flex-1 items-center px-0.5 focus-visible:outline-white"
                >
                  <span
                    className={
                      "relative block h-1 w-full overflow-hidden rounded-full group-hover:bg-white/70 " +
                      (position < index ? "bg-white/80" : "bg-white/35")
                    }
                  >
                    {position === index && (
                      <span
                        key={story.id}
                        data-story-progress
                        className={"absolute inset-0 bg-white " + styles.progress}
                        style={{ animationPlayState: advancing ? "running" : "paused" }}
                        onAnimationEnd={() => {
                          goTo((index + 1) % frames.length);
                        }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlayOverride(!playing)}
              aria-label={playing ? "Pause stories" : "Play stories"}
              className="ml-auto grid size-11 place-items-center rounded-full bg-black/55 text-white hover:bg-black/80"
            >
              {playing ? (
                <PauseIcon size={18} weight="fill" aria-hidden="true" />
              ) : (
                <PlayIcon size={18} weight="fill" aria-hidden="true" />
              )}
            </button>
          </div>
          {photo && (
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-4 pt-12 pb-3 text-xs leading-relaxed text-white sm:px-5">
              <a href={photo.source} className="underline underline-offset-2">
                {photo.alt} · {photo.author}
              </a>
              {" · "}
              <a href={photo.licenseUrl} className="underline underline-offset-2">
                {photo.license}
              </a>
              {" · cropped"}
            </figcaption>
          )}
        </figure>

        <div className="flex min-w-0 flex-col px-5 pt-5 pb-3 sm:px-8 sm:pt-8 lg:pt-10">
          <article
            key={story.id}
            aria-labelledby={preview ? "home-story-title" : "edition-story-title"}
            className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-1 motion-safe:duration-200"
          >
            <p className="flex flex-wrap gap-x-2 gap-y-1 text-sm font-bold text-zinc-700">
              <span>{story.category}</span>
              <span className="text-zinc-600">{story.timing}</span>
            </p>
            {preview ? (
              <h3
                id="home-story-title"
                className="mt-3 text-pretty text-3xl leading-tight font-bold tracking-tight text-[#162849] xl:text-4xl"
              >
                {story.title}
              </h3>
            ) : (
              <h2
                id="edition-story-title"
                className="mt-3 text-pretty text-3xl leading-tight font-bold tracking-tight text-[#162849] sm:text-4xl xl:text-5xl"
              >
                {story.title}
              </h2>
            )}
            <p className="mt-4 max-w-prose leading-relaxed text-zinc-700">{story.summary}</p>
            {preview ? (
              <Link
                href={"/this-week#" + story.id}
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-zellige hover:underline"
              >
                Open this story in the edition <ArrowRightIcon size={16} aria-hidden="true" />
              </Link>
            ) : (
              <a
                href={story.href}
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-zellige hover:underline"
              >
                {story.source}{" "}
                <ArrowUpRightIcon size={16} aria-hidden="true" className="shrink-0" />
              </a>
            )}
          </article>
          <div className="mt-auto pt-6">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-t border-border pt-1.5">
              <button
                type="button"
                aria-disabled={index === 0}
                onClick={() => goTo(index - 1)}
                className="inline-flex min-h-11 items-center justify-self-start gap-1 text-sm font-bold text-zellige hover:underline aria-disabled:text-zinc-500 aria-disabled:no-underline"
              >
                <ArrowLeftIcon size={16} aria-hidden="true" className="shrink-0" /> Previous
              </button>
              <p
                aria-live={advancing ? "off" : "polite"}
                aria-atomic="true"
                className="text-center text-xs font-bold text-zinc-600"
              >
                <span className="sr-only">
                  {title}. {story.title}. Story{" "}
                </span>
                {index + 1} / {frames.length}
              </p>
              <button
                type="button"
                aria-disabled={index === frames.length - 1}
                onClick={() => goTo(index + 1)}
                className="inline-flex min-h-11 items-center justify-self-end gap-1 text-sm font-bold text-zellige hover:underline aria-disabled:text-zinc-500 aria-disabled:no-underline"
              >
                Next story <ArrowRightIcon size={16} aria-hidden="true" className="shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
