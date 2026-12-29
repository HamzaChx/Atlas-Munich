import Image from "next/image";

export interface Contributor {
  name: string;
  role: string;
  photo: string;
  url: string;
  /** Optional LinkedIn profile, shown beside the website. */
  linkedin?: string;
  /** object-position Y, 0 = top of source photo, 100 = bottom */
  focalY?: number;
}

export function ContributorCard({
  name,
  role,
  photo,
  url,
  linkedin,

  focalY = 22,
  websiteLabel,
}: Contributor & { websiteLabel: string }) {
  const link =
    "inline-flex min-h-11 items-center font-semibold text-zellige underline-offset-4 hover:underline";
  return (
    <article className="atlas-panel flex h-full flex-col overflow-hidden">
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
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="display-wide text-lg font-semibold leading-tight tracking-[-0.025em] text-zinc-900 sm:text-xl">
          {name}
        </h3>
        <p className="mt-1 text-sm leading-snug text-zinc-700 sm:text-base">{role}</p>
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
