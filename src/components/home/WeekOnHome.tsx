import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  FilmSlateIcon,
  NewspaperIcon,
  TrainIcon,
  WrenchIcon,
} from "@phosphor-icons/react/dist/ssr";
import { edition } from "@/data/resident-edition";
import { Link } from "@/i18n/navigation";

const headlines = [
  { icon: TrainIcon, tone: "bg-[#e2ecfe] text-[#25498e]" },
  { icon: WrenchIcon, tone: "bg-[#e1efdf] text-[#285b3f]" },
  { icon: FilmSlateIcon, tone: "bg-[#f3e7fb] text-[#663780]" },
];

export function WeekOnHome() {
  const [lead, ...briefs] = edition.items;
  return (
    <section aria-labelledby="home-week-heading" className="page-shell hidden lg:block">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
        <div>
          <p className="mb-1 text-xs font-bold tracking-widest text-zinc-600 uppercase">
            {edition.label}
          </p>
          <h2 id="home-week-heading" className="display-section">
            This week in Munich
          </h2>
        </div>
        <Link
          href="/this-week"
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
        >
          Read the edition <ArrowRightIcon size={18} aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-7 lg:grid-cols-[1.14fr_1fr]">
        <article className="overflow-hidden rounded-2xl border border-border bg-white">
          <figure>
            <Image
              src="/resident-preview/monacensia.jpg"
              alt="The Hildebrandhaus in Munich"
              width={1280}
              height={853}
              sizes="54vw"
              className="aspect-[16/7] w-full object-cover"
            />
            <figcaption className="bg-muted px-4 py-1 text-xs text-zinc-600">
              <a
                className="underline"
                href="https://commons.wikimedia.org/wiki/File:Hildebrandhaus_der_Monacensia.jpg"
              >
                Fentriss, Wikimedia Commons
              </a>{" "}
              ·{" "}
              <a className="underline" href="https://creativecommons.org/publicdomain/zero/1.0/">
                CC0
              </a>
            </figcaption>
          </figure>
          <div className="p-5">
            <p className="text-sm font-bold text-zellige">{lead.category}</p>
            <Link
              href={"/this-week#" + lead.id}
              className="mt-1 inline-flex items-center gap-2 text-2xl font-bold tracking-tight hover:text-zellige"
            >
              {lead.title}
              <ArrowUpRightIcon size={18} aria-hidden="true" />
            </Link>
          </div>
        </article>
        <ul className="divide-y divide-border border-y border-border">
          {briefs.slice(0, 3).map((story, index) => {
            const { icon: Icon, tone } = headlines[index] ?? {
              icon: NewspaperIcon,
              tone: "bg-[#ecebe4] text-[#475163]",
            };
            return (
              <li key={story.id}>
                <Link
                  href={"/this-week#" + story.id}
                  className="group grid grid-cols-[2.6rem_1fr_auto] items-center gap-3 py-4"
                >
                  <span className={"grid size-10 place-items-center rounded-xl " + tone}>
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold text-zellige">{story.category}</span>
                    <span className="mt-1 block text-lg font-bold group-hover:text-zellige">
                      {story.title}
                    </span>
                  </span>
                  <ArrowUpRightIcon size={17} aria-hidden="true" className="text-zellige" />
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/plans"
              className="inline-flex min-h-12 items-center gap-2 font-semibold text-zellige hover:underline"
            >
              Look for a weekend plan <ArrowRightIcon size={17} aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
