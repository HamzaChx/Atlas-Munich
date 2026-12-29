import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { ExplorerGuide } from "@/lib/guide-tree-server";
import { firstSentence } from "@/lib/text";

/**
 * The guide everything else hangs on, at the head of the list. It shows its
 * own steps, each one a link, because their order is the point.
 */
export function StartGuide({ guide }: { guide: ExplorerGuide }) {
  return (
    <section
      aria-labelledby="start-guide"
      data-guide={guide.slug}
      className="flex h-full w-full flex-col rounded-2xl bg-zellige p-5 text-white sm:p-8"
    >
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <h2
            id="start-guide"
            className="display-title [--title-size:clamp(2.125rem,4.4vw,3.75rem)]"
          >
            <Link href={guide.href} className="underline-offset-8 hover:underline">
              {guide.title}
            </Link>
          </h2>
          <p className="mt-3 max-w-[24rem] text-pretty text-lg leading-snug text-white/85 lg:mt-4 lg:text-xl">
            {firstSentence(guide.summary)}
          </p>
        </div>
        <Image
          src="/illustrations/balcony.webp"
          alt=""
          width={1536}
          height={1024}
          sizes="(min-width: 1024px) 320px, 240px"
          className="hidden h-auto w-[38%] max-w-80 shrink-0 sm:block"
        />
      </div>
      <ol className="mt-auto grid gap-x-8 pt-6 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-4">
        {guide.sections.map((section, index) => (
          <li key={section.id}>
            <Link
              href={section.href}
              className="group flex min-h-11 items-center gap-3 py-1.5 font-semibold leading-snug"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-sm tabular-nums text-zellige">
                {index + 1}
              </span>
              <span className="underline-offset-4 group-hover:underline">{section.label}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
