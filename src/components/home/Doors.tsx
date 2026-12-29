/**
 * Every part of the site as a door: a photograph, and under it a plate in
 * that part's own colour. The plate is solid, so the words never depend on
 * what the photograph happens to be doing behind them.
 */
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/* In reading order. The two wide ones are the two things people come back
   for: the map and the guides. `dense` closes the gaps they leave. */
const DOORS = [
  { key: "map", href: "/map", plate: "bg-tint-terra", acc: "text-acc-terra", big: true },
  { key: "bureaucracy", href: "/bureaucracy", plate: "bg-tint-blue", acc: "text-acc-blue" },
  { key: "healthcare", href: "/healthcare", plate: "bg-tint-teal", acc: "text-acc-teal" },
  {
    key: "career",
    href: "/guides/find-werkstudent-job",
    plate: "bg-tint-plum",
    acc: "text-acc-plum",
  },
  { key: "academic", href: "/academic", plate: "bg-tint-green", acc: "text-acc-green" },
  {
    key: "community",
    href: "/community",
    plate: "bg-tint-saffron",
    acc: "text-acc-saffron",
  },
  { key: "guides", href: "/guides", plate: "bg-tint-green", acc: "text-acc-green", wide: true },
  { key: "chat", href: "/chat", plate: "bg-tint-blue", acc: "text-acc-blue" },
] as const;

export function Doors() {
  const t = useTranslations("home");

  return (
    <section aria-labelledby="doors" className="page-shell py-16 sm:py-24">
      <h2 id="doors" className="display-section text-zinc-900 dark:text-zinc-50">
        {t("doorsTitle")}
      </h2>

      <ul className="mt-8 grid grid-flow-row-dense grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:auto-rows-[19rem] lg:grid-cols-4">
        {DOORS.map((door) => {
          const big = "big" in door;
          const wide = "wide" in door;
          return (
            <li
              key={door.key}
              className={cn(big && "col-span-2 lg:row-span-2", wide && "col-span-2")}
            >
              <Link
                href={door.href}
                className={cn(
                  "group flex h-full flex-col overflow-hidden rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-zellige focus-visible:ring-offset-2 focus-visible:ring-offset-ground",
                  door.plate
                )}
              >
                <span
                  className={cn(
                    "relative block min-h-0 flex-1 overflow-hidden",
                    big || wide ? "aspect-[16/10]" : "aspect-[5/4]",
                    "lg:aspect-auto"
                  )}
                >
                  <Image
                    src={`/masonry/${door.key}.webp`}
                    alt=""
                    fill
                    sizes={
                      big || wide
                        ? "(min-width: 1024px) 640px, 100vw"
                        : "(min-width: 1024px) 320px, 50vw"
                    }
                    className="object-cover"
                  />
                </span>
                <span className={cn("block", big ? "p-5 sm:p-7" : "p-4 sm:p-5")}>
                  <span
                    className={cn(
                      "display-wide block font-display font-extrabold leading-tight tracking-[-0.025em]",
                      big ? "text-2xl sm:text-4xl" : "text-lg sm:text-xl",
                      door.acc
                    )}
                  >
                    {t(`showcase.${door.key}.label`)}
                  </span>
                  <span
                    className={cn(
                      "mt-1 block leading-snug text-zinc-700 underline-offset-4 group-hover:underline dark:text-zinc-200",
                      big ? "text-base sm:text-lg" : "text-sm"
                    )}
                  >
                    {t(`showcase.${door.key}.title`)}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
