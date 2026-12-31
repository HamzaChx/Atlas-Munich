export const edition = {
  label: "Sample edition",
  items: [
    {
      id: "literary-archive",
      category: "City life · Bogenhausen",
      title: "Inside a Munich literary archive",
      summary:
        "A past edition of Monacensia’s archive series introduced the Janssen sisters. Explore the library’s current programme for the next public visit.",
      source: "Rathaus Umschau archive",
      href: "https://ru.muenchen.de/2026/239",
    },
    {
      id: "tram",
      category: "Getting around",
      title: "Check the tram before you leave",
      summary: "Check current U-Bahn, tram and bus changes with MVG before heading out.",
      source: "MVG service notices",
      href: "https://www.mvg.de/verbindungen/betriebsmeldungen?lang=de",
    },
    {
      id: "tech-calendar",
      category: "Tech & makers",
      title: "A calendar for Munich’s tech scene",
      summary: "Browse public workshops, demo days and meetups from UnternehmerTUM.",
      source: "EntrepreneurTUM events",
      href: "https://www.unternehmertum.de/events/?lang=de",
    },
    {
      id: "shoufli",
      category: "Culture",
      title: "A Munich film collective tells stories of home",
      summary:
        "A past Shoufli programme turned a writing workshop into a collective short film about memory and belonging.",
      source: "Import Export archive",
      href: "https://import-export.cc/event/shoufli-letters-from-home/",
    },
  ],
} as const;
