const licenses = {
  "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 3.0 DE": "https://creativecommons.org/licenses/by/3.0/de/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

function photo(
  id: string,
  file: string,
  author: string,
  license: keyof typeof licenses,
  alt: string
) {
  return {
    src: "/resident-preview/weekly/" + id + ".webp",
    source:
      "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(file.replaceAll(" ", "_")),
    author,
    license,
    licenseUrl: licenses[license],
    alt,
  };
}

export const editionPhotos: Record<string, ReturnType<typeof photo>> = {
  "mvv-january-fares": photo(
    "u-bahn",
    "Platform of the Marienplatz U-Bahn station in Munich.jpg",
    "Wilfredor",
    "CC0 1.0",
    "Yellow-tiled Marienplatz U-Bahn platform"
  ),
  "new-year-city-rules": photo(
    "town-hall",
    "Neues Rathaus Marienplatz Munich Sunset.jpg",
    "Joao Alves",
    "CC BY 2.0",
    "Munich’s New Town Hall at sunset"
  ),
  "pineapple-winter-market": photo(
    "parcel-hall",
    "München-Neuhausen Paketposthalle 144.jpg",
    "GFreihalter",
    "CC BY-SA 3.0",
    "The former parcel sorting hall in Neuhausen"
  ),
  "freiham-photo-exhibition": photo(
    "isarphilharmonie",
    "Isarphilharmonie Muenchen-1.jpg",
    "Rufus46",
    "CC BY-SA 4.0",
    "Isarphilharmonie at the Gasteig HP8 complex in Sendling"
  ),
  "egypt-modernity-exhibition": photo(
    "egyptian-museum",
    "Staatliches Museum Ägyptischer Kunst - Haupteingang.jpg",
    "High Contrast",
    "CC BY 3.0 DE",
    "Entrance to Munich’s State Museum of Egyptian Art"
  ),
  "student-discount-ticket": photo(
    "tram",
    "Munich - Karlsplatz tram stop.jpg",
    "Tiia Monto",
    "CC BY-SA 3.0",
    "A Munich tram at Karlsplatz"
  ),
  "mensa-winter-break": photo(
    "garching",
    "110403015-TUM.JPG",
    "Graf-flugplatz",
    "CC BY-SA 3.0",
    "An archival view of the TUM campus dining area in Garching"
  ),
  "lmu-exam-registration": photo(
    "lmu",
    "Hauptgebäude LMU.jpg",
    "A.Schnurrenberger",
    "CC0 1.0",
    "Front of LMU Munich’s main building"
  ),
  "hp8-english-board-games": photo(
    "halle-e",
    "Isarphilharmonie Halle E Muenchen-1.jpg",
    "Rufus46",
    "CC BY-SA 4.0",
    "Halle E at the Gasteig HP8 complex"
  ),
};
