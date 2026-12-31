export type EditionItem = {
  id: string;
  category: string;
  timing: string;
  title: string;
  summary: string;
  source: string;
  href: string;
};

const news = [
  {
    id: "mvv-january-fares",
    category: "Transport",
    timing: "From 1 January",
    title: "Munich’s public transport fares change in January",
    summary:
      "The standard Deutschlandticket goes from €63 to €66.80 a month. The new price applies automatically to existing subscriptions. The MVV also expands into Kaufbeuren and Ostallgäu, so some trips farther west now use one MVV ticket.",
    source: "MVG fare changes",
    href: "https://www.mvg.de/news/tarifwechsel",
  },
  {
    id: "new-year-city-rules",
    category: "City update",
    timing: "31 December–1 January",
    title: "Munich publishes its New Year’s Eve fireworks zones",
    summary:
      "The city has separate restrictions for the central pedestrian area, the area inside the Mittlerer Ring and the streets around Hellabrunn. Check the city’s maps for the hours and rules where you’ll be.",
    source: "City of Munich maps and rules",
    href: "https://www.muenchen.de/veranstaltungen/feuerwerk-silvester-2026-2027-regeln-boeller-verbot",
  },
] as const satisfies readonly EditionItem[];

const events = [
  {
    id: "pineapple-winter-market",
    category: "Neuhausen · Free entry",
    timing: "Through 6 January",
    title: "One last winter market at Pineapple Park",
    summary:
      "The market by the old parcel hall stays open through the Epiphany holiday. Walk the stalls for free, or pay for rides, food and drinks.",
    source: "Pineapple Park event details",
    href: "https://www.pineapplepark-munich.com/winterwonderland",
  },
  {
    id: "freiham-photo-exhibition",
    category: "Sendling · Free entry",
    timing: "Through 31 January",
    title: "See a Munich neighborhood take shape in photos",
    summary:
      "A photography project following Freiham’s development since 2017 is on display at Halle E in Gasteig HP8. The gallery is a short stop you can pair with a visit to Munich’s public library in the same hall.",
    source: "Gasteig exhibition and hours",
    href: "https://www.gasteig.de/veranstaltungen/freiham-ein-neuer-stadtteil-entsteht/",
  },
  {
    id: "egypt-modernity-exhibition",
    category: "Maxvorstadt · €6 regular, €4 reduced",
    timing: "Open 6 January · runs through 4 April",
    title: "See modern Egypt through Alfred Seiland’s lens",
    summary:
      "At the Egyptian Museum, Seiland’s photographs put archaeological sites next to the everyday life that surrounds them. The museum is open on Epiphany, 6 January.",
    source: "Museum hours and exhibition tickets",
    href: "https://smaek.de/ihr-besuch/",
  },
] as const satisfies readonly EditionItem[];

const students = [
  {
    id: "student-discount-ticket",
    category: "Student budget",
    timing: "From 1 January",
    title: "The Bavarian student transit ticket moves to €46.80",
    summary:
      "Students enrolled at a Bavarian institution can apply for the reduced Deutschlandticket. Use your university login if supported, or follow MVG’s instructions for submitting proof of eligibility.",
    source: "MVG eligibility and ordering",
    href: "https://www.mvg.de/abos-tickets/abos/ermaessigungsticket.html",
  },
  {
    id: "mensa-winter-break",
    category: "Campus life",
    timing: "4 and 7 January",
    title: "Dorm offices reopen before the mensas",
    summary:
      "Studierendenwerk housing offices reopen on 4 January. Its dining facilities are closed through 6 January and reopen from 7 January. Check your campus location before making a lunch trip.",
    source: "Studierendenwerk holiday hours",
    href: "https://www.studierendenwerk-muenchen-oberbayern.de/news/allgemeines/wir-gehen-in-die-winterpause/",
  },
  {
    id: "lmu-exam-registration",
    category: "LMU School of Management",
    timing: "Registration 7–10 January",
    title: "Save the January exam registration window",
    summary:
      "LMU’s LSF portal is offline through 6 January. The School of Management says sign-up for its main module exam period reopens on 7 January and closes on 10 January. Check your own faculty’s dates if you study elsewhere at LMU.",
    source: "LMU School of Management notice",
    href: "https://www.som.lmu.de/alumni/de/aktuelles/newsuebersicht/news/wichtig-lsf-vom-24122026-bis-06012027-nicht-verfuegbar-pruefungsanmeldungen-rechtzeitig-erledigen-4eb17087.html",
  },
  {
    id: "hp8-english-board-games",
    category: "Meet people · Free · English",
    timing: "Coming up: Sunday 10 January, 15:00",
    title: "Drop in for English-language board games at HP8",
    summary:
      "Munich Public Library hosts a free afternoon and evening of games in Halle E. The hosts explain the games and you can drop in at any time. Seats are limited, so reserve via the linked group if you want to secure a spot.",
    source: "Gasteig event and sign-up",
    href: "https://www.gasteig.de/en/events/brettspiele-platz-in-english-37/",
  },
] as const satisfies readonly EditionItem[];

export const edition = {
  label: "31 December 2026 – 6 January 2027",
  lead: news[0],
  headlines: [
    { item: news[1], section: "news" },
    { item: events[0], section: "events" },
    { item: students[1], section: "students" },
  ],
  sections: [
    { id: "news", title: "City news", items: news },
    { id: "events", title: "Things to do", items: events },
    { id: "students", title: "For students", items: students },
  ],
} as const;
