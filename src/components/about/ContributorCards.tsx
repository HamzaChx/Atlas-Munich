import Image from "next/image";

import { cn } from "@/lib/utils";

export interface Contributor {
  name: string;
  role: string;
  photo: string;
  url: string;
  /** Optional LinkedIn profile, shown beside the website. */
  linkedin?: string;
  /** Flat plate under the portrait, and the accent that reads on it. */
  plate: string;
  acc: string;
  /** object-position Y, 0 = top of source photo, 100 = bottom */
  focalY?: number;
}

const FRAME = "flex h-full flex-col overflow-hidden rounded-3xl";

export function ContributorCard({
  name,
  role,
  photo,
  url,
  linkedin,
  plate,
  acc,
  focalY = 22,
  websiteLabel,
}: Contributor & { websiteLabel: string }) {
  const link = cn(
    "inline-flex min-h-11 items-center font-semibold underline decoration-current/30 underline-offset-4 outline-none hover:decoration-current focus-visible:ring-2 focus-visible:ring-zellige",
    acc
  );
  return (
    <article className={cn(FRAME, plate)}>
      <div className="relative aspect-[4/5] sm:aspect-square">
        <Image
          src={photo}
          alt={name}
          fill
          sizes="(min-width: 1024px) 410px, 50vw"
          style={{ objectPosition: `50% ${focalY}%` }}
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <h3 className="display-wide text-xl font-extrabold leading-tight tracking-[-0.025em] text-zinc-900 sm:text-2xl dark:text-zinc-50">
          {name}
        </h3>
        <p className="mt-1 text-sm leading-snug text-zinc-700 sm:text-base dark:text-zinc-200">
          {role}
        </p>
        <div className="-mb-2 mt-auto flex flex-wrap gap-x-5 pt-3 text-sm sm:text-base">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${websiteLabel}, ${name}`}
            className={link}
          >
            {websiteLabel}
          </a>
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn, ${name}`}
              className={link}
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
