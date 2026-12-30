export const screens = [
  {
    id: "home",
    label: "Homepage",
    variants: [
      ["Two ways in", "Give newcomers and residents equally clear next steps."],
      ["Resident lead", "Open with a concrete reason to come back this week."],
      ["Arrival lead", "Keep the familiar welcome and bring local plans into the next row."],
      ["Choose your path", "Put two desktop task panels above the familiar welcome."],
      ["Plan first", "Lead with a resident action and keep arrival help beside it."],
    ],
  },
  {
    id: "weekly",
    label: "This week",
    variants: [
      ["Editorial edition", "One lead story, a few useful updates, and one ready-to-go plan."],
      ["The quick read", "A compact digest grouped by city life, culture, and local tech."],
      ["Weekend first", "Lead with things to do and keep city news close at hand."],
      ["City briefing", "A text-first newsroom with a dates and service rail."],
      [
        "Photo-led edition",
        "Use relevant photos where they add context and text-first cards elsewhere.",
      ],
      ["Neighborhood issue", "Lead with one part of Munich and keep a shorter citywide roundup."],
    ],
  },
  {
    id: "plans",
    label: "Ready-made plans",
    variants: [
      ["Plan library", "Start with time, price, or an indoor option."],
      ["Follow the route", "See each stop, its purpose, and what to book."],
      ["Pick your afternoon", "Compare plans by the practical details that change the decision."],
      ["By occasion", "Lead with curated choices for two common situations."],
      ["Featured pair", "Give two ready-made choices room before the full library."],
    ],
  },
  {
    id: "map",
    label: "City map",
    variants: [
      ["Map and details", "Pick a place and see the evidence beside the pin."],
      ["Search and sources", "Search for a place or product, then open its source."],
      ["Neighborhood picks", "Browse a few places around the part of town you are visiting."],
      ["Plan from a place", "Put evidence and linked itineraries above the map."],
      ["Find a reliable local", "Preview a sourcing-first entry point before exploring pins."],
    ],
  },
  {
    id: "community",
    label: "WhatsApp",
    variants: [
      ["Group invitation", "Give people a clear idea of why they would join."],
      ["One plan to join", "Show how a host-approved, one-off meetup could appear."],
      ["Between meetups", "Keep the page useful while the next group plan comes together."],
      ["Start a plan", "Show how to suggest a meetup and link directly to the group."],
      ["Group and fallback", "Give a self-guided alternative alongside the invitation."],
    ],
  },
];

export const links = {
  guides: "https://atlasmunich.de/guides",
  firstMonth: "https://atlasmunich.de/guides/first-30-days-munich",
  group: "https://chat.whatsapp.com/BjITbXHnM9Q6xapvC1Q3rX",
  hp8: "https://www.muenchner-stadtbibliothek.de/stadtbibliothek-im-hp8",
  elNador: "https://elnadormunich.de/",
  flaucher: "https://www.muenchen.de/en/living/various-places/flaucher",
  pinakothek: "https://www.pinakothek-der-moderne.de/en/planning-your-visit/",
  museum: "https://www.deutsches-museum.de/verkehrszentrum/besuch",
  park: "https://www.muenchen.de/sehenswuerdigkeiten/bavariapark",
  film: "https://www.museum-lichtspiele.de/programm",
  pizza: "https://lafantasiamuenchen.de/",
  samarkand: "https://www.samarkand-grill-burgerhaus.de/contact",
  flix: "https://import-export.cc/event/shoufli-letters-from-home/",
  mvg: "https://www.mvg.de/verbindungen/betriebsmeldungen?lang=de",
  city: "https://ru.muenchen.de/2026/239",
  tech: "https://www.unternehmertum.de/events/?lang=de",
};

export const updates = [
  {
    id: "archives",
    category: "City life",
    kicker: "Bogenhausen",
    title: "Inside a Munich literary archive",
    summary:
      "Monacensia’s archive series introduced the Janssen sisters. Use the library’s programme to find the next public visit.",
    source: "Rathaus Umschau",
    href: links.city,
    art: "guides",
  },
  {
    id: "service",
    category: "City life",
    kicker: "Across Munich",
    title: "Check the tram before you leave",
    summary: "Look up current U-Bahn, tram and bus changes with MVG before heading out.",
    source: "MVG service notices",
    href: links.mvg,
    art: "map",
  },
  {
    id: "demo",
    category: "Tech",
    kicker: "Munich startup scene",
    title: "From Munich labs to Demo Day",
    summary:
      "EntrepreneurTUM’s December showcase is an example of a local tech story. Find its next public talks and meetups on the organiser’s calendar.",
    source: "UnternehmerTUM",
    href: links.tech,
    art: "work",
  },
  {
    id: "film-story",
    category: "Culture",
    kicker: "Import Export",
    title: "A film collective tells stories of home",
    summary:
      "At a past Shoufli screening, a writing workshop became a collective short film about memory and belonging.",
    source: "Import Export",
    href: links.flix,
    art: "community",
  },
];

export const plans = [
  {
    id: "sendling",
    name: "Library, river, Moroccan dinner",
    location: "Sendling",
    time: "2–3 hours",
    budget: "Library free · dinner extra",
    type: "Partly outdoors",
    filters: ["All", "Indoor option"],
    intro:
      "Read a little at HP8, walk toward the Isar if the weather suits, then sit down for Moroccan dinner.",
    image: "balcony",
    colors: "sand",
    stops: [
      {
        name: "Halle E at Gasteig HP8",
        description: "Start at the city library in the former transformer hall.",
        href: links.hp8,
        icon: "book",
      },
      {
        name: "Flaucher by the Isar",
        description: "An optional riverside detour when the weather and daylight are on your side.",
        href: links.flaucher,
        icon: "tree",
      },
      {
        name: "El Nador",
        description: "Check the Moroccan menu and book a table if you are going before a concert.",
        href: links.elNador,
        icon: "food",
      },
    ],
  },
  {
    id: "museum",
    name: "Sunday art for €1",
    location: "Maxvorstadt",
    time: "About 2 hours",
    budget: "€1 museum entry",
    type: "Indoors",
    filters: ["All", "Under €10", "Indoor option"],
    intro:
      "Pick one collection at Pinakothek der Moderne, then leave time for a coffee or a second nearby museum.",
    image: "guides",
    colors: "lilac",
    stops: [
      {
        name: "Pinakothek der Moderne",
        description:
          "The museum advertises €1 admission on Sundays. Check the visitor page for current hours.",
        href: links.pinakothek,
        icon: "book",
      },
      {
        name: "NS-Dokumentationszentrum",
        description: "A nearby alternative with free admission and a different subject.",
        href: "https://www.nsdoku.de/besuch/allgemeine-infos",
        icon: "book",
      },
    ],
  },
  {
    id: "haidhausen",
    name: "A film and dinner in Haidhausen",
    location: "Haidhausen",
    time: "About 3 hours",
    budget: "Film ticket + dinner",
    type: "Indoors",
    filters: ["All", "Indoor option"],
    intro: "Pick a screening and its language first, then work dinner around showtime.",
    image: "map",
    colors: "mint",
    stops: [
      {
        name: "Museum Lichtspiele",
        description: "Check the actual screening language and subtitle details before booking.",
        href: links.film,
        icon: "film",
      },
      {
        name: "La Fantasia OST",
        description: "Pizza in Haidhausen. The restaurant advertises halal meat and vegan pizzas.",
        href: links.pizza,
        icon: "food",
      },
      {
        name: "Samarkand",
        description: "An alternative dinner stop near Ostbahnhof.",
        href: links.samarkand,
        icon: "food",
      },
    ],
  },
  {
    id: "bavaria",
    name: "Trains, trams and Bavariapark",
    location: "Westend",
    time: "2–3 hours",
    budget: "Museum ticket · park free",
    type: "Partly outdoors",
    filters: ["All", "Indoor option"],
    intro:
      "Spend the afternoon at the transport museum and step outside for a short park walk when it suits.",
    image: "study",
    colors: "blue",
    stops: [
      {
        name: "Deutsches Museum Verkehrszentrum",
        description: "Start with trains, trams, and the museum’s transport collection.",
        href: links.museum,
        icon: "train",
      },
      {
        name: "Bavariapark",
        description: "A relaxed outdoor stop next to the museum.",
        href: links.park,
        icon: "tree",
      },
    ],
  },
];

export const places = [
  {
    id: "el-nador",
    name: "El Nador",
    location: "Sendling",
    address: "Schäftlarnstraße 62",
    category: "Restaurants",
    label: "Venue website",
    detail:
      "The venue publishes a Moroccan menu and takes reservations. Halal scope needs confirmation.",
    href: links.elNador,
    x: 57,
    y: 76,
    terms: "Moroccan tajine dinner mint tea",
  },
  {
    id: "hp8",
    name: "Stadtbibliothek im HP8",
    location: "Sendling",
    address: "Hans-Preißinger-Straße 8",
    category: "Culture",
    label: "City library",
    detail:
      "The library lists Halle E, visitor hours and music, language and learning collections.",
    href: links.hp8,
    x: 47,
    y: 86,
    terms: "library books music indoor",
  },
  {
    id: "dolphin",
    name: "Dolphin Market",
    location: "Moosach",
    address: "Gröbenzeller Straße 2",
    category: "Groceries",
    label: "Retailer website",
    detail:
      "The retailer lists halal meat and specific lamb and poultry cuts. Daily stock can change.",
    href: "https://dolphinmarket.de/sortiment/tuerkische-metzgerei-muenchen",
    x: 22,
    y: 20,
    terms: "halal butcher lamb poultry groceries fish",
  },
  {
    id: "radan",
    name: "Radan’s Supermarket",
    location: "Milbertshofen",
    address: "Schleißheimer Straße 209",
    category: "Groceries",
    label: "Retailer website",
    detail: "The retailer lists a halal butcher counter, rice, grains and spices.",
    href: "https://radans-supermarket.de/",
    x: 53,
    y: 21,
    terms: "halal butcher rice grain spices groceries",
  },
  {
    id: "hahn",
    name: "Hahn Fleischhandel",
    location: "Schlachthofviertel",
    address: "Zenettistraße 10",
    category: "Groceries",
    label: "Supplier statement",
    detail:
      "The supplier advertises certified halal meat and says it serves private buyers. Certificate scope needs checking.",
    href: "https://www.hahn-fleisch.de/halal-fleisch/",
    x: 43,
    y: 65,
    terms: "lamb halal butcher meat groceries",
  },
  {
    id: "la-fantasia",
    name: "La Fantasia OST",
    location: "Haidhausen",
    address: "Seeriederstraße 5",
    category: "Restaurants",
    label: "Venue website",
    detail:
      "The restaurant advertises halal meat and vegan pizzas. Check directly for specific dishes and preparation.",
    href: links.pizza,
    x: 76,
    y: 51,
    terms: "pizza restaurant halal vegan dinner",
  },
];

export const eventExample = {
  title: "A walk by the Isar",
  area: "Sendling",
  summary:
    "Meet for a short walk and decide on tea afterwards. Come on your own or bring a friend.",
};
