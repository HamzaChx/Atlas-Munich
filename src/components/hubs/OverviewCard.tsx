import Image from "next/image";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

import { Link } from "@/i18n/navigation";
import { GUIDE_ART } from "@/lib/category-accents";
import type { ExplorerGuide } from "@/lib/guide-tree-server";
import { cn } from "@/lib/utils";
import type { CategoryKey } from "@/types";

/**
 * An overview in the list: its name and its tasks, each a link of its own, so
 * a reader goes straight to the one thing they came to do.
 */
export function OverviewCard({
  guide,
  topic,
  pointed,
}: {
  guide: ExplorerGuide;
  topic: CategoryKey;
  pointed?: boolean;
}) {
  return (
    <section
      aria-labelledby={`overview-${guide.slug}`}
      data-guide={guide.slug}
      className={cn(
        "atlas-panel flex h-full w-full flex-col p-4 sm:p-5",
        pointed && "ring-2 ring-zellige"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <h2
          id={`overview-${guide.slug}`}
          className="text-pretty text-lg font-semibold leading-tight tracking-tight sm:text-xl"
        >
          <Link href={guide.href} className="hover:text-zellige">
            {guide.title}
          </Link>
        </h2>
        <Image
          src={GUIDE_ART[topic]}
          alt=""
          width={256}
          height={256}
          sizes="64px"
          className="size-12 shrink-0 object-contain sm:size-16"
        />
      </div>
      <ul className="mt-2 divide-y divide-border sm:mt-auto sm:pt-3">
        {guide.children.map((child) => (
          <li key={child.slug}>
            <Link
              href={child.href}
              data-guide={child.slug}
              className="group flex min-h-11 items-center justify-between gap-3 py-2 text-[0.9375rem] font-semibold leading-snug text-zinc-800 hover:text-zellige"
            >
              {child.label}
              <ArrowRightIcon className="size-4 shrink-0 text-zellige" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
