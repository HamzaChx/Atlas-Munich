export type TripPhoto = {
  src: string;
  source: string;
  author: string;
  license: string;
  licenseUrl?: string;
};

export const tripPhotos: Record<string, TripPhoto> = {
  augsburg: {
    src: "/resident-preview/day-trips/augsburg.webp",
    source: "https://commons.wikimedia.org/wiki/File:Augsburg_-_Markt.jpg",
    author: "Guido Radig",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
  },
  "bad-toelz": {
    src: "/resident-preview/day-trips/bad-toelz.webp",
    source: "https://commons.wikimedia.org/wiki/File:Bad_toelz.jpg",
    author: "MarkusZi",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  freising: {
    src: "/resident-preview/day-trips/freising.webp",
    source: "https://commons.wikimedia.org/wiki/File:Domberg_FS.jpg",
    author: "Doktor Oli",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  bruck: {
    src: "/resident-preview/day-trips/bruck.webp",
    source: "https://commons.wikimedia.org/wiki/File:St._Mari%C3%A4_Himmelfahrt_2022-08-21.jpg",
    author: "2015 Michael 2015",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  ammersee: {
    src: "/resident-preview/day-trips/ammersee.webp",
    source: "https://commons.wikimedia.org/wiki/File:Luftaufnahme_Herrsching_am_Ammersee.jpg",
    author: "Michael Knall",
    license: "Public domain",
  },
  landshut: {
    src: "/resident-preview/day-trips/landshut.webp",
    source: "https://commons.wikimedia.org/wiki/File:Landshut_02.jpg",
    author: "H.Helmlechner",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  },
  murnau: {
    src: "/resident-preview/day-trips/murnau.webp",
    source: "https://commons.wikimedia.org/wiki/File:Murnau2007.jpg",
    author: "Manuel Schunder",
    license: "Public domain",
  },
  oberschleissheim: {
    src: "/resident-preview/day-trips/oberschleissheim.webp",
    source: "https://commons.wikimedia.org/wiki/File:Aerial_image_of_the_Schleissheim_Palace.jpg",
    author: "Carsten Steger",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  poing: {
    src: "/resident-preview/day-trips/poing.webp",
    source: "https://commons.wikimedia.org/wiki/File:Bergfeldsee_Poing.jpg",
    author: "Edelmauswaldgeist",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  },
  schliersee: {
    src: "/resident-preview/day-trips/schliersee.webp",
    source: "https://commons.wikimedia.org/wiki/File:Schliersee_St._Sixtus-1.jpg",
    author: "Rufus46",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  starnberg: {
    src: "/resident-preview/day-trips/starnberg.webp",
    source: "https://commons.wikimedia.org/wiki/File:Starnberg,_Stadt_und_Schloss.jpg",
    author: "Boschfoto",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  dachau: {
    src: "/resident-preview/day-trips/dachau.webp",
    source: "https://commons.wikimedia.org/wiki/File:Dachau_Altstadt_Klosterstra%C3%9Fe.JPG",
    author: "Schlaier",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
  },
  tegernsee: {
    src: "/resident-preview/day-trips/tegernsee.webp",
    source: "https://commons.wikimedia.org/wiki/File:TegernseeTownBavaria01.jpg",
    author: "Alexander Z.",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
};
