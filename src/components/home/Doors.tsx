import Image from "next/image";
import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { START_TOPICS } from "@/data/topics";
import { GUIDE_ART } from "@/lib/category-accents";

export function Doors() {
  const t = useTranslations("home");
  const tTopics = useTranslations("categories");
  const doors = [
    ...START_TOPICS.map(({ key, href }) => ({
      key,
      href,
      art: GUIDE_ART[key],
      name: tTopics(`${key}.title`),
    })),
    { key: "map", href: "/map", art: "/illustrations/map.webp", name: t("mapTopic") },
  ];

  return (
    <section aria-labelledby="topics" className="page-shell">
      <div className="mb-2.5 flex items-center justify-between gap-3 sm:mb-5">
        <h2
          id="topics"
          className="text-[1.25rem] max-[359px]:text-lg font-semibold leading-tight tracking-[-0.035em] sm:text-[2rem]"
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
      {/* 2D on phones: 2x3 wide thumb-friendly cards with visible 3-word topic hints */}
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6 lg:gap-4">
        {doors.map(({ key, href, art, name }) => (
          <li key={key}>
            <Link
              href={href}
              className="group atlas-panel flex h-full flex-col items-start gap-2 p-3 transition-colors hover:border-zellige sm:items-stretch sm:gap-3 sm:p-4 lg:pt-5"
            >
              <div className="flex w-full items-center justify-between gap-2 sm:flex-col sm:items-stretch sm:gap-3">
                <Image
                  src={art}
                  alt=""
                  width={256}
                  height={256}
                  sizes="(min-width: 1024px) 100px, 56px"
                  className="size-11 shrink-0 object-contain sm:mx-auto sm:size-[4.5rem] lg:size-[6.25rem]"
                />
                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zellige sm:hidden"
                />
              </div>
              <span className="flex w-full items-center justify-between gap-1 text-[0.9375rem] font-semibold leading-tight tracking-tight group-hover:text-zellige sm:text-lg lg:text-base xl:text-lg">
                {name}
                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="hidden size-[18px] shrink-0 sm:block"
                />
              </span>
              <span className="-mt-1 text-pretty text-xs leading-snug text-zinc-600 sm:-mt-2 sm:text-sm">
                {t(`topicHints.${key}`)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
