import Image from "next/image";
import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const topics = [
  ["housing", "/guides/find-apartment-munich", "bg-tint-saffron"],
  ["paperwork", "/guides#kvr-residence", "bg-tint-blue"],
  ["health", "/guides/student-health-insurance", "bg-tint-green"],
  ["study", "/guides#university-life", "bg-tint-plum"],
  ["work", "/guides#career", "bg-tint-terra"],
  ["map", "/map", "bg-tint-teal"],
] as const;

export function Doors() {
  const t = useTranslations("home");

  return (
    <section aria-labelledby="topics" className="page-shell">
      <div className="mb-2 flex items-center justify-between gap-3 sm:mb-5">
        <h2
          id="topics"
          className="text-[1.375rem] max-[359px]:text-xl font-semibold leading-tight tracking-[-0.04em] sm:text-[2rem]"
        >
          {t("doorsTitle")}
        </h2>
        <Link
          href="/guides"
          className="flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-zellige underline-offset-4 hover:underline sm:text-base"
        >
          {t("allGuides")} <ArrowRightIcon size={18} aria-hidden="true" />
        </Link>
      </div>
      <ul className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6 lg:gap-4">
        {topics.map(([key, href, tint]) => (
          <li key={key}>
            <Link
              href={href}
              className={cn(
                "flex h-full flex-col items-center justify-between gap-1 rounded-2xl px-1 py-3 sm:rounded-[1.25rem] motion-safe:transition-transform motion-safe:hover:-translate-y-1 sm:gap-3 sm:p-4 lg:pt-5",
                tint
              )}
            >
              <Image
                src={`/illustrations/${key}.webp`}
                alt=""
                width={256}
                height={256}
                sizes="(min-width: 1024px) 100px, 72px"
                className="size-14 sm:size-[4.5rem] object-contain lg:size-[6.25rem]"
              />
              <span className="flex w-full items-center justify-center gap-1 text-[0.875rem] max-[359px]:text-[0.8125rem] sm:justify-between font-semibold lg:text-base xl:text-lg leading-tight tracking-tight sm:text-lg">
                {t(`topics.${key}`)}
                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="hidden size-[18px] shrink-0 sm:block"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
