"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import type { EditionItem } from "@/data/resident-edition";

export function EditionStories({
  items,
  image,
  tint,
  reverse = false,
}: {
  items: readonly EditionItem[];
  image: string;
  tint: string;
  reverse?: boolean;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    function showLinkedStory() {
      const match = items.findIndex(({ id }) => "#" + id === window.location.hash);
      if (match !== -1) setIndex(match);
    }
    showLinkedStory();
    window.addEventListener("hashchange", showLinkedStory);
    return () => window.removeEventListener("hashchange", showLinkedStory);
  }, [items]);

  const story = items[index];

  function turnPage(offset: number) {
    const next = index + offset;
    if (next < 0 || next >= items.length) return;
    setIndex(next);
    window.history.replaceState(window.history.state, "", "#" + items[next].id);
  }

  return (
    <div className="relative">
      {items.map(({ id }) => (
        <span key={id} id={id} aria-hidden="true" className="absolute top-0 scroll-mt-44" />
      ))}
      <div
        className={
          "grid min-w-0 overflow-hidden rounded-sm " +
          (reverse
            ? "sm:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] "
            : "sm:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] ") +
          tint
        }
      >
        <article
          key={story.id}
          aria-labelledby={story.id + "-title"}
          className="px-4 pt-5 pb-3 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-1 motion-safe:duration-200 sm:p-7"
        >
          <p className="text-sm font-bold text-zinc-700">
            {story.category} · {story.timing}
          </p>
          <h3
            id={story.id + "-title"}
            className="mt-2 text-pretty text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl"
          >
            {story.title}
          </h3>
          <p className="mt-3 max-w-prose leading-relaxed text-zinc-800">{story.summary}</p>
          <a
            href={story.href}
            className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-zellige hover:underline"
          >
            {story.source} <ArrowUpRightIcon size={16} className="shrink-0" aria-hidden="true" />
          </a>
        </article>
        <div
          aria-hidden="true"
          className={
            "hidden items-center justify-center p-8 sm:flex " + (reverse ? "sm:order-first" : "")
          }
        >
          <Image
            src={image}
            alt=""
            width={256}
            height={256}
            sizes="(min-width: 1024px) 220px, 160px"
            className="aspect-square w-full max-w-[13.75rem] rotate-[-6deg] object-contain"
          />
        </div>
      </div>
      {items.length > 1 && (
        <div className="mt-1 grid grid-cols-[1fr_auto_1fr] items-center gap-x-2 border-b border-border">
          <button
            type="button"
            aria-disabled={index === 0}
            onClick={() => turnPage(-1)}
            className="inline-flex min-h-11 items-center justify-self-start gap-1 text-left text-sm font-bold text-zellige hover:underline aria-disabled:text-zinc-500 aria-disabled:no-underline"
          >
            <ArrowLeftIcon size={16} className="shrink-0" aria-hidden="true" /> Previous story
          </button>
          <span
            aria-live="polite"
            aria-atomic="true"
            className="text-sm font-semibold text-zinc-600"
          >
            <span className="sr-only">{story.title}. Story </span>
            {index + 1} of {items.length}
          </span>
          <button
            type="button"
            aria-disabled={index === items.length - 1}
            onClick={() => turnPage(1)}
            className="inline-flex min-h-11 items-center justify-self-end gap-1 text-right text-sm font-bold text-zellige hover:underline aria-disabled:text-zinc-500 aria-disabled:no-underline"
          >
            Next story <ArrowRightIcon size={16} className="shrink-0" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
