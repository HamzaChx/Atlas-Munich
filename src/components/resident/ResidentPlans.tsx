import Image from "next/image";

export const stories = [
  {
    id: "sendling",
    area: "Sendling",
    title: "From Halle E to the dinner table",
    deck: "A library, a stretch of the Isar, and a Moroccan dinner to end the afternoon.",
    image: "/resident-preview/isar.jpg",
    alt: "The Isar and its wooded banks at Flaucher",
    credit: [
      "Rufus46",
      "https://commons.wikimedia.org/wiki/File:Isar_am_Flaucher_Muenchen-6.jpg",
      "CC BY-SA 3.0",
      "https://creativecommons.org/licenses/by-sa/3.0/",
    ],
    time: "2–3 hours · Library free, dinner extra",
    chapters: [
      [
        "An afternoon that starts indoors",
        "Begin at Gasteig HP8 in Halle E, the former transformer hall that now houses part of the city library. Pick something from the music or language collection, or use the hall as the place to meet a friend. Starting indoors means the afternoon works even if the weather decides otherwise.",
      ],
      [
        "A turn toward the river",
        "If there’s daylight, leave some time for the Isar at Flaucher. The river is the optional bit, which makes the timing forgiving. If it’s raining or everyone is already hungry, stay in Sendling and go straight to dinner.",
      ],
      [
        "A table at El Nador",
        "End at El Nador for a Moroccan dinner. Look at the restaurant’s menu before you go. If you have tickets for a concert at HP8, the restaurant asks you to reserve your table well before the show. That gives the afternoon a natural finish even if you skip the riverside detour.",
      ],
    ],
  },
  {
    id: "sunday-art",
    area: "Maxvorstadt",
    title: "A Sunday with one room at a time",
    deck: "A slow look at the Kunstareal, with a €1 Sunday ticket and room for a change of plans.",
    image: "/illustrations/study.webp",
    alt: "",
    time: "About 2 hours · €1 Pinakothek Sunday admission",
    chapters: [
      [
        "Give yourself one place to start",
        "Start at Pinakothek der Moderne on a Sunday, when the museum lists admission at €1. Choose one collection before you go in. Following one thing that catches your eye makes a better small afternoon than trying to fit the whole building into it.",
      ],
      [
        "Choose what stays with you",
        "When you come out, compare what each of you would go back to see. You can spend the rest of the afternoon on that conversation or continue to the nearby NS-Dokumentationszentrum for a different visit. The documentation centre is free and deals with the history of National Socialism in Munich.",
      ],
    ],
  },
  {
    id: "haidhausen",
    area: "Haidhausen",
    title: "An evening that starts with the credits",
    deck: "Choose a film at Museum Lichtspiele and keep the table flexible.",
    image: "/illustrations/map.webp",
    alt: "",
    time: "About 3 hours · Film ticket and dinner",
    chapters: [
      [
        "Let the screening set the evening",
        "Start with the Museum Lichtspiele programme. The film you can both watch comfortably is the one to build around, so check the language and subtitles while picking a screening. An early show leaves dinner open afterwards. A later one gives you time to eat first.",
      ],
      [
        "Keep the conversation going",
        "If you want a nearby dinner option, try La Fantasia OST on Seeriederstraße. It advertises halal meat and vegan pizzas, and its own menu is the place to check individual dishes. Leave enough time to talk about the film before the evening becomes a dash for the last tram.",
      ],
    ],
  },
];

export function StoryImage({
  story,
  className = "",
}: {
  story: (typeof stories)[number];
  className?: string;
}) {
  return (
    <figure className={"overflow-hidden rounded-2xl bg-zellige-soft " + className}>
      <Image
        src={story.image}
        width={1100}
        height={680}
        alt={story.alt}
        sizes="(min-width: 1024px) 65vw, 95vw"
        className={
          "w-full " + (story.credit ? "aspect-[16/8] object-cover" : "h-52 object-contain p-4")
        }
      />
      {story.credit && (
        <figcaption className="bg-white px-4 py-2 text-xs text-zinc-600">
          <a href={story.credit[1]} className="underline">
            {story.credit[0]}, Wikimedia Commons
          </a>{" "}
          ·{" "}
          <a href={story.credit[3]} className="underline">
            {story.credit[2]}
          </a>{" "}
          · cropped in display
        </figcaption>
      )}
    </figure>
  );
}
