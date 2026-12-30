import Image from "next/image";
import { ArrowRightIcon, ArrowUpRightIcon, MapPinIcon } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";

export const outings = [
  {
    id: "sendling",
    area: "Sendling",
    title: "Library, river, Moroccan dinner",
    meta: "2–3 hours · Library free, dinner extra",
    image: "/illustrations/balcony.webp",
    tint: "bg-[#f4ead1]",
    stops: [
      [
        "Halle E at Gasteig HP8",
        "Start at the city library in the former transformer hall.",
        "https://www.muenchner-stadtbibliothek.de/stadtbibliothek-im-hp8",
      ],
      [
        "Flaucher by the Isar",
        "Add this riverside detour if the weather and daylight suit.",
        "https://www.muenchen.de/en/living/various-places/flaucher",
      ],
      [
        "El Nador",
        "Check the Moroccan menu and book ahead if you are going before a concert.",
        "https://elnadormunich.de/",
      ],
    ],
    mapQuery: "Stadtbibliothek im Gasteig HP8",
  },
  {
    id: "sunday-art",
    area: "Maxvorstadt",
    title: "Sunday art for €1",
    meta: "About 2 hours · €1 museum entry",
    image: "/illustrations/study.webp",
    tint: "bg-[#eeebfa]",
    stops: [
      [
        "Pinakothek der Moderne",
        "The museum advertises €1 admission on Sundays. Check its current hours.",
        "https://www.pinakothek-der-moderne.de/en/planning-your-visit/",
      ],
      [
        "NS-Dokumentationszentrum",
        "A nearby alternative with free admission and a different subject.",
        "https://www.nsdoku.de/besuch/allgemeine-infos",
      ],
    ],
    mapQuery: "Pinakothek der Moderne",
  },
  {
    id: "haidhausen",
    area: "Haidhausen",
    title: "A film and dinner in Haidhausen",
    meta: "About 3 hours · Film ticket and dinner",
    image: "/illustrations/map.webp",
    tint: "bg-[#e6efe2]",
    stops: [
      [
        "Museum Lichtspiele",
        "Choose a screening and check its language and subtitles.",
        "https://www.museum-lichtspiele.de/programm",
      ],
      [
        "La Fantasia OST",
        "The pizzeria advertises halal meat and vegan pizzas. Check the menu for the dishes you want.",
        "https://lafantasiamuenchen.de/",
      ],
    ],
    mapQuery: "Museum Lichtspiele",
  },
] as const;

export function OutingCards({ onPlans = false }: { onPlans?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {outings.map((outing) => (
        <article
          className="overflow-hidden rounded-2xl border border-border bg-white"
          key={outing.id}
        >
          <div className={"grid h-32 place-items-center " + outing.tint}>
            <Image
              src={outing.image}
              width={225}
              height={150}
              alt=""
              className="h-28 w-auto object-contain"
            />
          </div>
          <div className="p-5">
            <p className="text-sm font-bold text-zellige">{outing.area}</p>
            <h3 className="mt-2 text-xl font-bold tracking-tight">{outing.title}</h3>
            <p className="mt-2 text-zinc-600">{outing.meta}</p>
            <Link
              href={onPlans ? "#" + outing.id : "/plans#" + outing.id}
              className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
            >
              Open plan <ArrowRightIcon size={16} aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ResidentHero() {
  return (
    <section className="page-shell hidden grid-cols-[48%_52%] items-center gap-4 py-12 lg:grid">
      <div>
        <p className="mb-3 text-sm font-bold tracking-widest text-zellige uppercase">
          A local guide to Munich
        </p>
        <h1 className="text-[clamp(3.2rem,4.9vw,5rem)] leading-[1.02] font-semibold tracking-[-0.055em]">
          <span className="block">Find your feet.</span>
          <span className="block text-zellige">Find your Munich.</span>
        </h1>
        <p className="mt-5 max-w-md text-xl text-zinc-600">
          Get through your first weeks, find something to do this weekend, or pick a place to meet a
          friend.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/this-week" className={buttonVariants({ size: "lg" })}>
            This week in Munich <ArrowRightIcon size={18} aria-hidden="true" />
          </Link>
          <Link
            href="/guides/first-30-days-munich"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            Your first 30 days
          </Link>
        </div>
      </div>
      <Image
        src="/illustrations/balcony.webp"
        alt=""
        width={1536}
        height={1024}
        sizes="(min-width: 1280px) 656px, 52vw"
        className="h-auto w-full"
      />
    </section>
  );
}

export function ResidentHomePlans() {
  return (
    <section className="page-shell hidden pb-9 lg:block" aria-labelledby="resident-plans">
      <div className="mb-5 flex items-center justify-between gap-5">
        <h2 id="resident-plans" className="display-section">
          Make a plan
        </h2>
        <Link
          href="/plans"
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
        >
          All ready-made plans <ArrowRightIcon size={18} aria-hidden="true" />
        </Link>
      </div>
      <OutingCards />
    </section>
  );
}

export function OutingStops() {
  return (
    <div className="mt-9 space-y-6">
      {outings.map((outing) => (
        <section
          key={outing.id}
          id={outing.id}
          className="scroll-mt-24 rounded-2xl border border-border bg-white p-5 sm:p-8"
        >
          <p className="text-sm font-bold text-zellige">{outing.area}</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">{outing.title}</h2>
          <ol className="mt-5 space-y-4">
            {outing.stops.map(([name, description, href], index) => (
              <li className="flex items-start gap-3" key={name}>
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-zellige-soft font-bold text-zellige"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-bold">{name}</h3>
                  <p className="text-zinc-600">{description}</p>
                  <a
                    href={href}
                    className="inline-flex min-h-10 items-center gap-1 font-semibold text-zellige hover:underline"
                  >
                    Visitor information <ArrowUpRightIcon size={16} aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href={"/map?q=" + encodeURIComponent(outing.mapQuery)}
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
          >
            <MapPinIcon size={18} aria-hidden="true" /> Find a stop on the Atlas map
          </Link>
        </section>
      ))}
    </div>
  );
}
