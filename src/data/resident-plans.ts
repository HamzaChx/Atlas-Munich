import { additionalOutings, moreVenues } from "./resident-plans-expansion";
import {
  dayTripOutings,
  dayTripTravel,
  dayTripVenues,
  type DayTripTravel,
} from "./resident-day-trips";

type Cost = "Free entry" | "Paid entry" | "Pay for purchases" | "Check event price";
type Setting = "Indoors" | "Outdoors" | "Mixed";
export type Venue = { name: string; source: string; cost: Cost; setting: Setting; note: string };

export const venues = {
  ...moreVenues,
  ...dayTripVenues,
  hp8: {
    name: "Halle E at Gasteig HP8",
    source: "https://www.muenchner-stadtbibliothek.de/stadtbibliothek-im-hp8",
    cost: "Free entry",
    setting: "Indoors",
    note: "Start inside Halle E, the former transformer hall now used by the city library.",
  },
  flaucher: {
    name: "Flaucher by the Isar",
    source: "https://www.muenchen.de/en/living/various-places/flaucher",
    cost: "Free entry",
    setting: "Outdoors",
    note: "Leave room for a riverside walk. Check conditions and use marked paths.",
  },
  nador: {
    name: "El Nador",
    source: "https://elnadormunich.de/",
    cost: "Pay for purchases",
    setting: "Indoors",
    note: "Check the Moroccan menu and reserve ahead if you have an HP8 concert.",
  },
  gasteig: {
    name: "Gasteig HP8 programme",
    source: "https://www.gasteig.de/veranstaltungen/",
    cost: "Paid entry",
    setting: "Indoors",
    note: "Choose a listed performance first and check its individual price and booking.",
  },
  westpark: {
    name: "Westpark",
    source: "https://www.muenchen.de/sehenswuerdigkeiten/westpark",
    cost: "Free entry",
    setting: "Outdoors",
    note: "Pick one end of the park before meeting up and leave the rest of the walk open.",
  },
  bavariapark: {
    name: "Bavariapark",
    source: "https://www.muenchen.de/sehenswuerdigkeiten/bavariapark",
    cost: "Free entry",
    setting: "Outdoors",
    note: "Use the park as a short outdoor break from the museum or the Theresienwiese.",
  },
  transport: {
    name: "Deutsches Museum Verkehrszentrum",
    source: "https://www.deutsches-museum.de/verkehrszentrum/besuch",
    cost: "Paid entry",
    setting: "Indoors",
    note: "Choose a section of the transport collection and check the visitor information before setting off.",
  },
  bavaria: {
    name: "Bavaria and Ruhmeshalle",
    source: "https://www.muenchen.de/sehenswuerdigkeiten/aussichtspunkte/ruhmeshalle-mit-bavaria",
    cost: "Free entry",
    setting: "Outdoors",
    note: "See the Bavaria statue from outside. Climbing inside is a separate visit with its own season and price.",
  },
  pinakothek: {
    name: "Pinakothek der Moderne",
    source: "https://www.pinakothek-der-moderne.de/en/planning-your-visit/",
    cost: "Paid entry",
    setting: "Indoors",
    note: "Choose one collection. The museum lists €1 admission on Sundays.",
  },
  alte: {
    name: "Alte Pinakothek",
    source: "https://www.pinakothek.de/de/besuch",
    cost: "Paid entry",
    setting: "Indoors",
    note: "Check the visitor page and pick a handful of paintings to spend time with.",
  },
  brandhorst: {
    name: "Museum Brandhorst",
    source: "https://www.museum-brandhorst.de/en/info-tickets/",
    cost: "Paid entry",
    setting: "Indoors",
    note: "Check the current exhibitions and ticket information before picking a time.",
  },
  nsdoku: {
    name: "NS-Dokumentationszentrum",
    source: "https://www.nsdoku.de/besuch/allgemeine-infos",
    cost: "Free entry",
    setting: "Indoors",
    note: "Leave time for a reflective visit about the history of National Socialism in Munich.",
  },
  lenbach: {
    name: "Lenbachhaus",
    source: "https://www.lenbachhaus.de/en/visit/plan-your-visit",
    cost: "Paid entry",
    setting: "Indoors",
    note: "Pick one exhibition or collection and check current hours and ticket options.",
  },
  oldgarden: {
    name: "Alter Botanischer Garten",
    source: "https://www.muenchen.de/en/sights/attractions/old-botanical-garden",
    cost: "Free entry",
    setting: "Outdoors",
    note: "Take a short garden break near the main station.",
  },
  hofgarten: {
    name: "Hofgarten",
    source: "https://www.muenchen.de/en/sights/attractions/hofgarten",
    cost: "Free entry",
    setting: "Outdoors",
    note: "Meet in the garden and leave time for a short circuit.",
  },
  english: {
    name: "Englischer Garten",
    source: "https://www.muenchen.de/en/sights/attractions/english-garden",
    cost: "Free entry",
    setting: "Outdoors",
    note: "Pick the southern end if you're linking this with the city centre.",
  },
  elisabeth: {
    name: "Elisabethmarkt",
    source: "https://www.muenchen.de/sehenswuerdigkeiten/top-sehenswuerdigkeiten/elisabethmarkt",
    cost: "Pay for purchases",
    setting: "Outdoors",
    note: "Check market hours and pick something to take away.",
  },
  viktualien: {
    name: "Viktualienmarkt",
    source: "https://www.muenchen.de/sehenswuerdigkeiten/top-sehenswuerdigkeiten/viktualienmarkt",
    cost: "Pay for purchases",
    setting: "Outdoors",
    note: "Meet before choosing a stall. Check market trading days first.",
  },
  wiener: {
    name: "Wiener Markt",
    source:
      "https://www.muenchen.de/maerkte/muenchner-maerkte-viktualienmarkt-wiener-platz-und-mehr",
    cost: "Pay for purchases",
    setting: "Outdoors",
    note: "Use Wiener Platz as a meeting point and check the market's hours.",
  },
  science: {
    name: "Deutsches Museum on Museumsinsel",
    source: "https://www.deutsches-museum.de/museumsinsel/besuch",
    cost: "Paid entry",
    setting: "Indoors",
    note: "Choose one or two exhibitions before you arrive.",
  },
  lichtspiele: {
    name: "Museum Lichtspiele",
    source: "https://www.museum-lichtspiele.de/programm",
    cost: "Paid entry",
    setting: "Indoors",
    note: "Pick the screening first and check its spoken language and subtitles.",
  },
  fantasia: {
    name: "La Fantasia OST",
    source: "https://lafantasiamuenchen.de/",
    cost: "Pay for purchases",
    setting: "Indoors",
    note: "Check the Haidhausen branch's menu and fit dinner around your screening.",
  },
  samarkand: {
    name: "Samarkand Grill & Burgerhaus",
    source: "https://www.samarkand-grill-burgerhaus.de/contact",
    cost: "Pay for purchases",
    setting: "Indoors",
    note: "Check the venue's current menu and opening hours before heading to Ostbahnhof.",
  },
  motorama: {
    name: "Stadtbibliothek im Motorama",
    source: "https://www.muenchner-stadtbibliothek.de/stadtbibliothek-im-motorama",
    cost: "Free entry",
    setting: "Indoors",
    note: "Use the library near Rosenheimer Platz as an easy starting point.",
  },
  monacensia: {
    name: "Monacensia im Hildebrandhaus",
    source: "https://www.muenchner-stadtbibliothek.de/monacensia-im-hildebrandhaus",
    cost: "Free entry",
    setting: "Indoors",
    note: "Check which archive displays or public programmes are available.",
  },
  stuck: {
    name: "Museum Villa Stuck",
    source: "https://www.villastuck.de/besuch",
    cost: "Paid entry",
    setting: "Indoors",
    note: "Read the museum's visitor information for current exhibitions and ticket rules.",
  },
  maximilian: {
    name: "Maximiliansanlagen",
    source: "https://www.muenchen.de/en/sights/parks/maximiliansanlagen",
    cost: "Free entry",
    setting: "Outdoors",
    note: "Choose a short stretch of the slope along the Isar rather than committing to the full park.",
  },
  olympic: {
    name: "Olympiapark",
    source: "https://www.muenchen.de/en/sights/attractions/olympic-park",
    cost: "Free entry",
    setting: "Outdoors",
    note: "The park is the outdoor stop. Attractions and special events have separate admission arrangements.",
  },
  welt: {
    name: "BMW Welt",
    source: "https://www.bmw-welt.com/en/index.html",
    cost: "Free entry",
    setting: "Indoors",
    note: "Basic public access is separate from the BMW Museum and special experiences. Check current visitor access.",
  },
  bmw: {
    name: "BMW Museum",
    source: "https://www.bmw-welt.com/en/index.html",
    cost: "Paid entry",
    setting: "Indoors",
    note: "Look up museum ticketing separately from BMW Welt.",
  },
  pool: {
    name: "Olympia-Schwimmhalle",
    source: "https://www.swm.de/baeder/olympia-schwimmhalle",
    cost: "Paid entry",
    setting: "Indoors",
    note: "Check lane availability, public swim hours and the current tariff.",
  },
  palacepark: {
    name: "Nymphenburg Palace Park",
    source: "https://www.muenchen.de/en/sights/parks/nymphenburg-palace-park",
    cost: "Free entry",
    setting: "Outdoors",
    note: "The park walk is separate from palace rooms and ticketed buildings. Check gate hours.",
  },
  botanical: {
    name: "Botanical Garden Munich-Nymphenburg",
    source: "https://botmuc.snsb.de/oeffnungszeiten-und-eintrittspreise/?lang=en",
    cost: "Paid entry",
    setting: "Mixed",
    note: "Check whether your chosen areas and glasshouses are open on the date you want.",
  },
  hirsch: {
    name: "Hirschgarten",
    source: "https://www.muenchen.de/sehenswuerdigkeiten/koeniglicher-hirschgarten",
    cost: "Free entry",
    setting: "Outdoors",
    note: "Treat the public park as the outing. Food and drink are separate purchases.",
  },
  pasingpark: {
    name: "Pasinger Stadtpark",
    source: "https://www.muenchen.de/sehenswuerdigkeiten/pasinger-stadtpark",
    cost: "Free entry",
    setting: "Outdoors",
    note: "Start in the park when you have daylight for an outdoor leg.",
  },
  pasingmarket: {
    name: "Pasinger Viktualienmarkt",
    source: "https://maerkte.muenchen.swm.de/unsere-maerkte/pasinger-viktualienmarkt.html",
    cost: "Pay for purchases",
    setting: "Outdoors",
    note: "Check stall hours before making this the meeting point.",
  },
  pasinglibrary: {
    name: "Stadtbibliothek Pasing",
    source: "https://www.muenchner-stadtbibliothek.de/orte-zeiten",
    cost: "Free entry",
    setting: "Indoors",
    note: "Use the city library's Pasing entry to check current hours.",
  },
  jewish: {
    name: "Jüdisches Museum München",
    source: "https://www.juedisches-museum-muenchen.de/museum/ihr-besuch",
    cost: "Paid entry",
    setting: "Indoors",
    note: "Check exhibition opening hours and entry details before leaving.",
  },
} as const satisfies Record<string, Venue>;

export type VenueId = keyof typeof venues;
export const themes = ["Culture", "Outdoors", "Food & film", "Family", "Free entry"] as const;
type Theme = (typeof themes)[number];
type Route = readonly [VenueId, VenueId, VenueId?];

function outing(
  id: string,
  area: string,
  title: string,
  theme: Theme,
  minutes: number,
  route: Route,
  story: string,
  optional?: VenueId,
  travel?: DayTripTravel
) {
  const stops = route
    .filter((stop): stop is VenueId => Boolean(stop))
    .map((stop) => ({ id: stop, ...venues[stop], optional: stop === optional }));
  return {
    id,
    area,
    title,
    theme,
    minutes,
    story,
    stops,
    travel,
    cost: stops.every((stop) => stop.optional || stop.cost === "Free entry")
      ? "Free core route"
      : stops.some((stop) => !stop.optional && stop.cost === "Paid entry")
        ? "Tickets needed"
        : stops.some((stop) => !stop.optional && stop.cost === "Check event price")
          ? "Check event price"
          : "Pay for purchases",
    weather: stops.every((stop) => stop.optional || stop.setting === "Indoors")
      ? "Works indoors"
      : stops.every((stop) => stop.optional || stop.setting === "Outdoors")
        ? "Mainly outdoors"
        : "Indoor and outdoor",
  };
}

export const residentPlans = [
  outing(
    "sendling",
    "Sendling",
    "From Halle E to the dinner table",
    "Food & film",
    150,
    ["hp8", "flaucher", "nador"],
    "Start somewhere that works even if one of you is late. In Halle E there is room to browse. Let the weather decide whether the river comes before dinner. El Nador is the end of the afternoon either way.",
    "flaucher"
  ),
  outing(
    "sunday-art",
    "Maxvorstadt",
    "A Sunday with one room at a time",
    "Culture",
    120,
    ["pinakothek", "nsdoku"],
    "Give one collection most of the afternoon. Afterwards, compare what each of you would go back to see. If you have time for a different kind of visit, the documentation centre is nearby.",
    "nsdoku"
  ),
  outing(
    "haidhausen",
    "Haidhausen",
    "An evening that starts with the credits",
    "Food & film",
    180,
    ["lichtspiele", "fantasia"],
    "Choose the showing first, especially if you're looking for a particular language. Dinner can go on either side of it. Leave enough time to keep talking about the film."
  ),
  outing(
    "sendling-books-river",
    "Sendling",
    "Books before the river",
    "Free entry",
    90,
    ["hp8", "flaucher"],
    "Meet indoors and pick something to show each other from the shelves. Once everybody is there, follow the Isar for as long as the light holds."
  ),
  outing(
    "sendling-concert-table",
    "Sendling",
    "Dinner before the hall lights dim",
    "Food & film",
    210,
    ["nador", "gasteig"],
    "Choose the concert first and book dinner backwards from its start time. Having dinner nearby leaves a gentler end to the evening than rushing across town."
  ),
  outing(
    "sendling-halle-show",
    "Sendling",
    "One building, two reasons to go",
    "Culture",
    150,
    ["hp8", "gasteig"],
    "Give yourself a quiet library hour before a performance at HP8. The first stop also works if you want to meet a friend before the ticketed part of the evening."
  ),
  outing(
    "westend-wheels-grass",
    "Westend",
    "Train carriages and a park bench",
    "Family",
    150,
    ["transport", "bavariapark"],
    "Start with the vehicle each person would most like to ride. When the museum is enough, move the conversation outdoors to Bavariapark."
  ),
  outing(
    "westend-open-air",
    "Westend",
    "A park and a view of Bavaria",
    "Free entry",
    75,
    ["bavariapark", "bavaria"],
    "Start with the quieter park and finish with the statue overlooking the Theresienwiese. Keep this one on the ground and the outing stays free."
  ),
  outing(
    "westend-engineering",
    "Westend",
    "Vehicles first, Bavaria afterwards",
    "Culture",
    135,
    ["transport", "bavaria"],
    "Go to the transport museum while you have fresh attention. Finish outside beneath the Bavaria statue if everyone still wants a short walk."
  ),
  outing(
    "westend-westpark",
    "Westend & Sendling-Westpark",
    "Two very different green breaks",
    "Outdoors",
    135,
    ["bavariapark", "westpark"],
    "Make the small park the meeting point and the big park the main part of the outing. Check transit between them if you want a shorter walk."
  ),
  outing(
    "kunstareal-colour",
    "Maxvorstadt",
    "Old masters, then a different kind of color",
    "Culture",
    150,
    ["alte", "brandhorst"],
    "Pick one painting to remember in the Alte Pinakothek. Carry that color or shape into a contemporary exhibition at Brandhorst."
  ),
  outing(
    "kunstareal-designed",
    "Maxvorstadt",
    "A double feature in the Kunstareal",
    "Culture",
    150,
    ["pinakothek", "brandhorst"],
    "Choose design or architecture to begin with. Save the second museum for a different medium so the two visits have a reason to sit next to each other."
  ),
  outing(
    "kunstareal-reflect",
    "Maxvorstadt",
    "A quiet afternoon around Königsplatz",
    "Culture",
    135,
    ["lenbach", "nsdoku"],
    "Take a focused art visit before making time for the documentation centre. Give the second stop its own pace and leave it for another day if needed."
  ),
  outing(
    "kunstareal-two-paintings",
    "Maxvorstadt",
    "Two paintings, two museums",
    "Culture",
    150,
    ["alte", "lenbach"],
    "Let each person choose one work to show the other. The walk between museums gives you time to talk about the first pick before you see the second."
  ),
  outing(
    "maxvorstadt-breath",
    "Maxvorstadt",
    "Art, then a garden break",
    "Culture",
    120,
    ["lenbach", "oldgarden"],
    "Start with one exhibition around Königsplatz. Take the short park stop afterwards when you want a little time outside before heading home."
  ),
  outing(
    "maxvorstadt-free",
    "Maxvorstadt",
    "History and fresh air near the station",
    "Free entry",
    105,
    ["nsdoku", "oldgarden"],
    "Leave most of the time for the documentation centre. The garden is an unhurried place to finish the outing on the way toward the station."
  ),
  outing(
    "kunstareal-full",
    "Maxvorstadt",
    "Three stops for a day of art",
    "Culture",
    240,
    ["alte", "pinakothek", "brandhorst"],
    "Spend the morning with older painting and make design the middle act. Use Brandhorst as the last chapter if you still have room for one more exhibition.",
    "brandhorst"
  ),
  outing(
    "hof-outdoors",
    "City centre & Lehel",
    "From one garden to another",
    "Free entry",
    105,
    ["hofgarten", "english"],
    "Meet in the smaller garden first so everyone knows where to start. Continue into the southern Englischer Garten when you want a longer stretch outside."
  ),
  outing(
    "market-hof",
    "City centre",
    "Market lunch to a quiet garden",
    "Food & film",
    105,
    ["viktualien", "hofgarten"],
    "Start with a stall while the market is trading. A garden circuit after lunch makes a natural finish without needing another reservation."
  ),
  outing(
    "market-history",
    "City centre",
    "A museum hour and a market stop",
    "Culture",
    130,
    ["jewish", "viktualien"],
    "Put the museum first and leave time for the visit to settle. Afterwards the market can be as short as a single stop for something to eat."
  ),
  outing(
    "garden-lunch",
    "City centre",
    "A garden walk before the market",
    "Outdoors",
    95,
    ["hofgarten", "viktualien"],
    "Use the garden as the rendezvous and the market as the reason to keep walking. Check trading hours before choosing a day."
  ),
  outing(
    "schwabing-market",
    "Schwabing",
    "Pick up a picnic in Schwabing",
    "Food & film",
    150,
    ["elisabeth", "english"],
    "Find something to take with you before heading toward the park. Keep the park leg short if you only have a lunch break."
  ),
  outing(
    "schwabing-walk",
    "Schwabing",
    "Walk first, market if there is time",
    "Outdoors",
    135,
    ["english", "elisabeth"],
    "Take the park leg while you have good light. The market can finish the outing if it is still trading. Check that before setting the meeting time.",
    "elisabeth"
  ),
  outing(
    "science-night",
    "Isar & Haidhausen",
    "From inventions to the cinema",
    "Family",
    210,
    ["science", "lichtspiele"],
    "Give the museum a clear finish time, then cross to the cinema for the screening you picked. The film gives a big museum afternoon a natural stopping point."
  ),
  outing(
    "science-market",
    "Isar & Haidhausen",
    "A market break after science",
    "Family",
    150,
    ["science", "wiener"],
    "Choose one museum section with a shared interest. Afterwards, make Wiener Platz the meeting point if the group splits up for a snack."
  ),
  outing(
    "science-pizza",
    "Isar & Haidhausen",
    "Museum questions over pizza",
    "Food & film",
    180,
    ["science", "fantasia"],
    "Pick one experiment or exhibit to talk about over dinner. Booking a late enough table gives the museum visit room to breathe."
  ),
  outing(
    "haidhausen-books-film",
    "Haidhausen",
    "A library hour before the film",
    "Culture",
    165,
    ["motorama", "lichtspiele"],
    "Meet by Rosenheimer Platz and browse for a while before your screening. Set the library window around the film rather than watching the clock while you read."
  ),
  outing(
    "haidhausen-market-film",
    "Haidhausen",
    "Wiener Platz to the opening credits",
    "Food & film",
    155,
    ["wiener", "lichtspiele"],
    "Meet at the market if it fits trading hours, then walk to the film. Choose a screening you can both watch comfortably before settling the start time."
  ),
  outing(
    "haidhausen-books-market",
    "Haidhausen",
    "An easy Rosenheimer Platz afternoon",
    "Culture",
    95,
    ["motorama", "wiener"],
    "Start in the library while everyone is finding their way over. Walk to Wiener Platz for the change of scene and make any market purchase optional."
  ),
  outing(
    "haidhausen-film-grill",
    "Haidhausen",
    "A film and a table near Ostbahnhof",
    "Food & film",
    190,
    ["lichtspiele", "samarkand"],
    "Give yourself time to talk after the credits, then continue toward dinner near Ostbahnhof. Look at hours for both stops before choosing a show."
  ),
  outing(
    "haidhausen-library-dinner",
    "Haidhausen",
    "Books first, dinner near the station",
    "Food & film",
    135,
    ["motorama", "samarkand"],
    "Plan a quiet first hour before dinner. The library means one of you can arrive early, and the station nearby makes the end easy."
  ),
  outing(
    "bogenhausen-two-houses",
    "Bogenhausen",
    "Two historic houses in one afternoon",
    "Culture",
    150,
    ["monacensia", "stuck"],
    "Start with books and archives at Hildebrandhaus. Then see how a second historic house presents art today. Check both programmes for the day you want."
  ),
  outing(
    "bogenhausen-reading-walk",
    "Bogenhausen",
    "Reading and a walk above the Isar",
    "Free entry",
    105,
    ["monacensia", "maximilian"],
    "Begin inside with an archive or reading stop. Finish with the park when the weather suits, leaving the outdoor leg as easy to drop as it is to extend.",
    "maximilian"
  ),
  outing(
    "bogenhausen-art-walk",
    "Bogenhausen",
    "Villa Stuck and a stretch of green",
    "Culture",
    125,
    ["stuck", "maximilian"],
    "Put the indoor visit first. Afterwards, take one stretch of the park to carry the pace of the exhibition outside."
  ),
  outing(
    "bogenhausen-long",
    "Bogenhausen",
    "A park, an exhibition, a library",
    "Culture",
    200,
    ["maximilian", "stuck", "monacensia"],
    "Begin outside while there is daylight. The exhibition is the middle of the afternoon, with a final library stop if schedules line up.",
    "monacensia"
  ),
  outing(
    "olympia-park-welt",
    "Olympiapark",
    "Park paths and BMW Welt",
    "Free entry",
    125,
    ["olympic", "welt"],
    "Start with an open-air circuit and finish indoors. The park and BMW Welt give you different ways to spend the time without a museum ticket."
  ),
  outing(
    "olympia-car-design",
    "Olympiapark",
    "One afternoon for car design",
    "Family",
    165,
    ["welt", "bmw"],
    "Start with what is on display at BMW Welt, then use a museum ticket for the historical part of the outing. Allow time between the two visits."
  ),
  outing(
    "olympia-museum-park",
    "Olympiapark",
    "Car history and a walk in the park",
    "Culture",
    165,
    ["bmw", "olympic"],
    "Give the museum the first part of the afternoon. After the last gallery, leave space to step outside rather than booking a second exhibition."
  ),
  outing(
    "olympia-swim",
    "Olympiapark",
    "A swim and a lap of the park",
    "Family",
    130,
    ["pool", "olympic"],
    "Check public swimming hours first, then make the park an easy optional finish. Leave the outdoor part short in colder weather.",
    "olympic"
  ),
  outing(
    "olympia-full",
    "Olympiapark",
    "From the park to the museum floor",
    "Family",
    210,
    ["olympic", "welt", "bmw"],
    "Pick one part of the park rather than trying to circle everything. BMW Welt makes an indoor pause before a separate museum visit."
  ),
  outing(
    "nymphenburg-gardens",
    "Nymphenburg",
    "Two kinds of garden afternoon",
    "Outdoors",
    165,
    ["palacepark", "botanical"],
    "Start with the broad palace grounds and save the more focused botanical visit for later. Check gate and glasshouse hours before setting off."
  ),
  outing(
    "nymphenburg-green",
    "Nymphenburg & Neuhausen",
    "Palace paths and a second park",
    "Free entry",
    145,
    ["palacepark", "hirsch"],
    "Walk one stretch of the palace grounds, then end at Hirschgarten if you want somewhere to sit. Allow a travel leg between the parks."
  ),
  outing(
    "nymphenburg-glasshouse",
    "Nymphenburg & Neuhausen",
    "Botanical collection, then a park break",
    "Outdoors",
    140,
    ["botanical", "hirsch"],
    "Make the botanical collection the reason to go and the public park your flexible finish. Check transit between the two before leaving."
  ),
  outing(
    "pasing-market-park",
    "Pasing",
    "Market food and a park break",
    "Food & film",
    125,
    ["pasingmarket", "pasingpark"],
    "Meet while the market is trading and pick something easy to carry. The park is where the afternoon can stretch out."
  ),
  outing(
    "pasing-books-park",
    "Pasing",
    "A library visit and a park walk",
    "Free entry",
    105,
    ["pasinglibrary", "pasingpark"],
    "Start inside, then take the park leg when the weather works. It is an easy plan to shorten if you only have part of the afternoon.",
    "pasingpark"
  ),
  outing(
    "pasing-market-books",
    "Pasing",
    "Market before the library",
    "Food & film",
    90,
    ["pasingmarket", "pasinglibrary"],
    "Do the time-sensitive market stop first, then continue into the library. It is an easy choice for a day when you do not want a long walk."
  ),
  outing(
    "pasing-three",
    "Pasing",
    "A whole afternoon close to home",
    "Family",
    155,
    ["pasingmarket", "pasinglibrary", "pasingpark"],
    "Choose something from the market, use the library for a quieter middle, and finish outside if you have daylight left.",
    "pasingpark"
  ),
  outing(
    "city-island",
    "City centre & Isar",
    "Science, market, then a garden",
    "Family",
    200,
    ["science", "viktualien", "hofgarten"],
    "Choose a museum exhibition as the main event. Pause at the market and make the garden the extra bit if the afternoon is still going.",
    "hofgarten"
  ),
  ...additionalOutings.map(([id, area, title, theme, minutes, route, story, optional]) =>
    outing(id, area, title, theme, minutes, route, story, optional)
  ),
  ...dayTripOutings.map(([id, area, title, theme, minutes, route, story, optional]) =>
    outing(id, area, title, theme, minutes, route, story, optional, dayTripTravel[area])
  ),
];

export type ResidentPlan = (typeof residentPlans)[number];
export const planAreas = [...new Set(residentPlans.map((plan) => plan.area))].sort();

export function planHref(id: string) {
  return "/plans?plan=" + encodeURIComponent(id) + "#selected-plan";
}

export function planDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  if (!hours) return remaining + " min";
  return hours + " hr" + (remaining ? " " + remaining + " min" : "");
}
