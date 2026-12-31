"use client";

import { useEffect, useRef, useState } from "react";

type Stop = { id: string; title: string; tone: string };

export function EditionRoute({ stops }: { stops: readonly Stop[] }) {
  const route = useRef<HTMLElement>(null);
  const [active, setActive] = useState(stops[0]?.id);

  useEffect(() => {
    const sections = stops.map(({ id }) => document.getElementById(id));
    let frame = 0;
    let jumpFrame = 0;

    function update() {
      const readingLine = Math.max(route.current?.getBoundingClientRect().bottom ?? 0, 0) + 52;
      const current = sections.findLast(
        (section) => section && section.getBoundingClientRect().top <= readingLine
      );
      setActive(current?.id ?? stops[0]?.id);
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    function revealLinkedStory() {
      const target = document.getElementById(window.location.hash.slice(1));
      const story = target?.querySelector<HTMLDetailsElement>(":scope > details");
      if (story) story.open = true;
      cancelAnimationFrame(jumpFrame);
      if (target) {
        jumpFrame = requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
      }
      scheduleUpdate();
    }

    revealLinkedStory();
    window.addEventListener("hashchange", revealLinkedStory);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(jumpFrame);
      window.removeEventListener("hashchange", revealLinkedStory);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [stops]);

  return (
    <nav
      ref={route}
      aria-label="In this edition"
      className="sticky top-(--header-h) z-20 border-y border-border bg-background/95 backdrop-blur-md"
    >
      <ol className="relative grid grid-cols-3 before:absolute before:inset-x-[16.7%] before:top-5 before:h-0.5 before:bg-[#9baabc]">
        {stops.map(({ id, title, tone }) => (
          <li key={id} className="relative text-center">
            <a
              href={"#" + id}
              aria-current={id === active ? "location" : undefined}
              className="group flex min-h-16 flex-col items-center justify-start gap-1.5 px-1 pt-3 pb-2 text-sm font-bold text-zinc-700 hover:text-foreground hover:underline aria-[current=location]:text-foreground"
            >
              <span
                aria-hidden="true"
                className={
                  "size-4 rounded-full border-[3px] bg-background motion-safe:transition-colors group-aria-[current=location]:bg-current " +
                  tone
                }
              />
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
