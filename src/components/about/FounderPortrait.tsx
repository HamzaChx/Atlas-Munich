import Image from "next/image";

export interface Founder {
  name: string;
  role: string;
  photo: string;
  /** object-position that keeps the face in the middle of the crop. */
  position: string;
  /** Enlarges the photo so both faces come out the same size. */
  zoom?: number;
  website: string;
  linkedin: string;
}

const link =
  "inline-flex min-h-11 items-center font-semibold text-zellige underline-offset-4 hover:underline";

export function FounderPortrait({
  name,
  role,
  photo,
  position,
  zoom = 1,
  website,
  linkedin,
  websiteLabel,
}: Founder & { websiteLabel: string }) {
  return (
    <article>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
        <Image
          src={photo}
          alt={name}
          fill
          preload
          sizes="(min-width: 1024px) 500px, 85vw"
          style={{
            objectPosition: position,
            transform: `scale(${zoom})`,
            transformOrigin: "62% 28%",
          }}
          className="object-cover"
        />
      </div>
      <h2 className="mt-4 font-display text-lg font-semibold leading-tight tracking-[-0.025em] text-zinc-900 sm:text-xl">
        {name}
      </h2>
      <p className="mt-1 text-sm leading-snug text-zinc-700 sm:text-base">{role}</p>
      <div className="mt-1 flex flex-wrap gap-x-5 text-sm sm:text-base">
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${websiteLabel}, ${name}`}
          className={link}
        >
          {websiteLabel}
        </a>
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`LinkedIn, ${name}`}
          className={link}
        >
          LinkedIn
        </a>
      </div>
    </article>
  );
}
