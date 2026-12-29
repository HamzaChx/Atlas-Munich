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
        {doors.map(({ key, href, art, name }) => (
          <li key={key}>
            <Link
              href={href}
              className="group atlas-panel flex h-full flex-col items-center gap-1 px-1 py-3 transition-colors hover:border-zellige sm:items-stretch sm:gap-3 sm:p-4 lg:pt-5"
            >
              <Image
                src={art}
                alt=""
                width={256}
                height={256}
                sizes="(min-width: 1024px) 100px, 72px"
                className="size-14 object-contain sm:mx-auto sm:size-[4.5rem] lg:size-[6.25rem]"
              />
              <span className="flex w-full items-center justify-center gap-1 text-[0.875rem] max-[359px]:text-[0.8125rem] sm:justify-between font-semibold lg:text-base xl:text-lg leading-tight tracking-tight group-hover:text-zellige sm:text-lg">
                {name}
                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="hidden size-[18px] shrink-0 sm:block"
                />
              </span>
              {/* What is inside, in the words a newcomer will meet. Left out on
                  phones, where three narrow columns have no room for it. */}
              <span className="hidden text-pretty text-sm leading-snug text-zinc-600 sm:-mt-2 sm:block">
                {t(`topicHints.${key}`)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
