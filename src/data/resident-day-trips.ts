import type { Venue } from "./resident-plans";

const mvv =
  "https://www.mvv-muenchen.de/fahrt-planen/fahrtinformationen/uebersicht-fahrplanauskunft/";

export type DayTripTravel = {
  service: string;
  arrival: string;
  railMinutes: number;
  href: string;
  bus?: boolean;
  onward?: string;
};

export const dayTripTravel = {
  Starnberg: { service: "S6", arrival: "Starnberg (See)", railMinutes: 30, href: mvv },
  Herrsching: { service: "S8", arrival: "Herrsching", railMinutes: 50, href: mvv },
  "Herrsching & Andechs": {
    service: "S8",
    arrival: "Herrsching",
    railMinutes: 50,
    bus: true,
    onward:
      "For the monastery, change to a bus for Andechs, Kloster. Check the return bus before setting off.",
    href: mvv,
  },
  Dachau: { service: "S2", arrival: "Dachau Bahnhof", railMinutes: 25, href: mvv },
  Freising: {
    service: "S1",
    arrival: "Freising",
    railMinutes: 45,
    onward: "On the S1, make sure your part of the train is marked Freising.",
    href: mvv,
  },
  Fürstenfeldbruck: { service: "S4", arrival: "Fürstenfeldbruck", railMinutes: 30, href: mvv },
  Tegernsee: {
    service: "BRB regional train",
    arrival: "Tegernsee",
    railMinutes: 65,
    onward: "Look for the Tegernsee portion of the train from München Hbf.",
    href: "https://www.brb.de/en/fahrplaene/linienuebersicht-fahrplaene/line/rb-57",
  },
  Murnau: {
    service: "Regional train",
    arrival: "Murnau",
    railMinutes: 60,
    href: "https://www.bahn.de/",
  },
  Oberschleißheim: { service: "S1", arrival: "Oberschleißheim", railMinutes: 25, href: mvv },
  Poing: { service: "S2", arrival: "Poing", railMinutes: 30, href: mvv },
  Augsburg: {
    service: "Regional train",
    arrival: "Augsburg Hbf",
    railMinutes: 45,
    href: "https://www.bahn.de/reisen/view/verbindung/augsburg/muenchen.shtml",
  },
  Landshut: {
    service: "Regional train",
    arrival: "Landshut (Bay) Hbf",
    railMinutes: 45,
    href: "https://www.bahn.de/reisen/view/verbindung/muenchen/landshut.shtml",
  },
  "Bad Tölz": {
    service: "BRB RB 56",
    arrival: "Bad Tölz",
    railMinutes: 60,
    href: "https://www.brb.de/en/fahrplaene/linienuebersicht-fahrplaene/line/rb-56",
  },
  Schliersee: {
    service: "BRB RB 55",
    arrival: "Schliersee",
    railMinutes: 55,
    href: "https://www.brb.de/de/fahrplaene/linienuebersicht-fahrplaene/linie/rb-55",
  },
} satisfies Record<string, DayTripTravel>;

const venue = (
  name: string,
  source: string,
  cost: Venue["cost"],
  setting: Venue["setting"],
  note: string
): Venue => ({ name, source, cost, setting, note });

export const dayTripVenues = {
  augsburgFuggerei: venue(
    "Fuggerei, Augsburg",
    "https://www.discover-bavaria.com/ausflugsziele/fuggerei-augsburg",
    "Paid entry",
    "Mixed",
    "Check admission before heading to the historic housing complex. Stay within areas open to visitors."
  ),
  augsburgPalais: venue(
    "Schaezlerpalais",
    "https://kunstsammlungen-museen.augsburg.de/schaezlerpalais",
    "Paid entry",
    "Indoors",
    "Check the collection hours and leave time for the palace rooms."
  ),
  augsburgSquare: venue(
    "Augsburg Rathausplatz",
    "https://www.augsburg.de/freizeit/veranstaltungen-auf-oeffentlichen-plaetzen",
    "Free entry",
    "Outdoors",
    "Meet in the public square. Check separately for access to the town hall."
  ),
  landshutGate: venue(
    "Ländtor, Landshut",
    "https://erleben.landshut.de/blog/laendtor-das-tor-zur-stadt/",
    "Free entry",
    "Outdoors",
    "Use the gate as a meeting point, then follow the older streets or the river."
  ),
  landshutGarden: venue(
    "Hof- und Herzoggarten, Landshut",
    "https://erleben.landshut.de/blog/ein-tag-im-hof-und-herzoggarten-landshut/",
    "Free entry",
    "Outdoors",
    "Allow for uphill paths and keep the park portion flexible in poor weather."
  ),
  landshutCastle: venue(
    "Burg Trausnitz",
    "https://burg-trausnitz.de/englisch/tourist/opening.htm",
    "Paid entry",
    "Indoors",
    "Check the next available tour and any seasonal closures before making the climb."
  ),
  toelzStreet: venue(
    "Marktstraße, Bad Tölz",
    "https://www.brb.de/de/freizeit/ausflugsziele/poi/bad-tolz",
    "Free entry",
    "Outdoors",
    "Start in the historic pedestrian street and cross toward the river when ready."
  ),
  toelzIsar: venue(
    "Isar riverfront, Bad Tölz",
    "https://www.muenchen.de/umland/bad-toelz-beliebtes-ausflugsziel-im-voralpenland",
    "Free entry",
    "Outdoors",
    "Use a public riverside path near town. Turn back if paths are icy or flooded."
  ),
  toelzMuseum: venue(
    "Stadtmuseum Bad Tölz",
    "https://stadt.bad-toelz.de/leben-bildung-freizeit/kultureinrichtungen-der-stadt/stadtmuseum",
    "Paid entry",
    "Indoors",
    "Check holiday hours. The museum’s entrance is on Marktstraße."
  ),
  schlierseeShore: venue(
    "Schliersee lakefront",
    "https://www.muenchen.de/freizeit/seen/schliersee",
    "Free entry",
    "Outdoors",
    "Stay on the public paths on the town side if you want to keep the afternoon short."
  ),
  schlierseeChurch: venue(
    "St. Sixtus, Schliersee",
    "https://www.schliersee.de/sommer/kultur-lebensart/kirchen/",
    "Free entry",
    "Indoors",
    "Check visitor access and give services priority."
  ),
  schlierseeMuseum: venue(
    "Markus Wasmeier Freilichtmuseum",
    "https://www.wasmeier.de/besucherinfo/",
    "Paid entry",
    "Mixed",
    "Check seasonal hours before planning the trip. The museum is in Neuhaus, one stop farther along the line at Fischhausen-Neuhaus."
  ),
  schleissheimGardens: venue(
    "Hofgarten Schleißheim",
    "https://www.schloesser.bayern.de/deutsch/garten/objekte/schl_ns.htm",
    "Free entry",
    "Outdoors",
    "Check the garden’s gate times before setting off. Palace interiors have separate tickets."
  ),
  schleissheimPalace: venue(
    "Neues Schloss Schleißheim",
    "https://schloesser.bayern.de/deutsch/schloss/objekte/schl_ns.htm",
    "Paid entry",
    "Indoors",
    "Check the palace’s opening hours and prices before choosing a train."
  ),
  schleissheimHangar: venue(
    "Flugwerft Schleißheim",
    "https://www.deutsches-museum.de/en/flugwerft-schleissheim/visit",
    "Paid entry",
    "Indoors",
    "Pick one part of the aviation museum to explore and check holiday hours."
  ),
  poingPark: venue(
    "Bergfeldpark Poing",
    "https://www.poing.de/leben-freizeit/sport-freizeit-erholung/bergfeldpark",
    "Free entry",
    "Outdoors",
    "Pick a public path through the park towards the lake. There are play areas along the way."
  ),
  poingLake: venue(
    "Bergfeldsee Poing",
    "https://www.poing.de/leben-freizeit/sport-freizeit-erholung/badesee",
    "Free entry",
    "Outdoors",
    "Use the lakeside paths for the outing. The kiosk is seasonal."
  ),
  poingWildpark: venue(
    "Wildpark Poing",
    "https://www.wildpark-poing.de/besucherinfo/",
    "Paid entry",
    "Outdoors",
    "Check admissions and last entry before making this your first stop."
  ),
  starnbergShore: venue(
    "Starnberg Seepromenade",
    "https://www.starnberg.de/kultur-freizeit/erholungsflaechen/gruenanlage-seepromenade/",
    "Free entry",
    "Outdoors",
    "Start at the public promenade a short walk from Starnberg (See) station."
  ),
  starnbergGarden: venue(
    "Starnberg Schlossgarten",
    "https://www.starnberg.de/kultur-freizeit/erholungsflaechen/parkanlage-schlossgarten",
    "Free entry",
    "Outdoors",
    "Check the municipal page for garden hours before heading uphill."
  ),
  starnbergMuseum: venue(
    "Museum Starnberger See",
    "https://www.museum-starnberger-see.de/besuch/oeffnungszeiten-und-preise",
    "Paid entry",
    "Indoors",
    "Check current museum hours and admission. Make this the anchor on a rainy day."
  ),
  herrschingShore: venue(
    "Herrsching lakeside promenade",
    "https://www.ammersee-region.de/herrsching",
    "Free entry",
    "Outdoors",
    "Pick a short stretch of public waterfront and leave time to walk back to the station."
  ),
  herrschingPark: venue(
    "Kurpark Herrsching",
    "https://www.ammersee-region.de/herrsching",
    "Free entry",
    "Outdoors",
    "Use the park and the outside of the Kurparkschlösschen as the stop. Exhibitions have separate hours."
  ),
  andechsChurch: venue(
    "Kloster Andechs pilgrimage church",
    "https://www.andechs.de/en/opening-hours.html",
    "Free entry",
    "Indoors",
    "Check church hours and services. Visitor access may pause during worship."
  ),
  andechsGasthof: venue(
    "Klostergasthof Andechs",
    "https://www.andechs.de/en/opening-hours.html",
    "Pay for purchases",
    "Indoors",
    "Look up kitchen hours and the menu before making the meal part of the trip."
  ),
  dachauOldTown: venue(
    "Dachau old town",
    "https://www.tourismus.dachau.de/historische-altstadt/",
    "Free entry",
    "Outdoors",
    "Walk the public streets around the town hall and leave time for the uphill stretch."
  ),
  dachauGarden: venue(
    "Schloss Dachau Hofgarten",
    "https://www.tourismus.dachau.de/schloss-dachau-geschichte-hofgarten-und-besuch/",
    "Free entry",
    "Outdoors",
    "This stop is the court garden. Check the seasonal gates and use the separate ticket information if you want to enter the palace."
  ),
  dachauGallery: venue(
    "Gemäldegalerie Dachau",
    "https://dachauer-galerien-museen.de/gemaeldegalerie/",
    "Paid entry",
    "Indoors",
    "Start with paintings by the former artists’ colony, then check admission and temporary exhibitions."
  ),
  dachauMuseum: venue(
    "Bezirksmuseum Dachau",
    "https://dachauer-galerien-museen.de/besucherinformation/",
    "Paid entry",
    "Indoors",
    "Confirm the museum’s own opening days and prices. This stop covers regional history."
  ),
  freisingSquare: venue(
    "Marienplatz, Freising",
    "https://tourismus.freising.de/sehenswert/historische-altstadt",
    "Free entry",
    "Outdoors",
    "Start in the old town and follow the open Moosach when you want a short walk."
  ),
  freisingHill: venue(
    "Domplatz, Freising",
    "https://tourismus.freising.de/en/sights/domberg-cathedral-hill",
    "Free entry",
    "Outdoors",
    "The stop is the public square. Check the lift hours if you plan to use it from the old town."
  ),
  freisingArt: venue(
    "Diözesanmuseum Freising",
    "https://tourismus.freising.de/sehenswert/museen-kunst/dioezesanmuseum",
    "Paid entry",
    "Indoors",
    "Check admission and current exhibitions before planning around a visit."
  ),
  freisingMuseum: venue(
    "Stadtmuseum Freising",
    "https://www.freising.de/kultur-freizeit/stadtmuseum",
    "Paid entry",
    "Indoors",
    "The city museum is in the Asam building. Check its current entry conditions."
  ),
  ffbAbbey: venue(
    "Kloster Fürstenfeld grounds",
    "https://www.fuerstenfeld.de/Ambiente",
    "Free entry",
    "Outdoors",
    "Walk the public courtyards. The church and event spaces have their own access and hours."
  ),
  ffbMuseum: venue(
    "Museum Fürstenfeldbruck",
    "https://www.museumffb.de/ffb-museum/web.nsf/id/pa_oeffnungszeiten-preise.html",
    "Paid entry",
    "Indoors",
    "Check admission and closures before making the museum the main stop."
  ),
  ffbTown: venue(
    "Fürstenfeldbruck old town and Amper",
    "https://www.landpartie-museen-muenchen.de/ueber-uns/fuerstenfeldbruck/",
    "Free entry",
    "Outdoors",
    "Keep to the public paths and choose a short riverside stretch near the center."
  ),
  tegernseeShore: venue(
    "Tegernsee lakeshore",
    "https://www.tegernsee.com/pois/schiffanlegestelle-rathaus-steg-1-2",
    "Free entry",
    "Outdoors",
    "Stay on the town side near the landing stages for an outing that works without a boat timetable."
  ),
  tegernseeChurch: venue(
    "St. Quirinus, Tegernsee",
    "https://www.tegernsee.com/pois/kath-pfarrkirche-st-quirinus-tegernsee-ehem-klosterkirche",
    "Free entry",
    "Indoors",
    "Check for services before visiting the former monastery church."
  ),
  tegernseeArt: venue(
    "Olaf Gulbransson Museum",
    "https://www.olaf-gulbransson-museum.de/%C3%B6ffnungszeiten-und-eintrittspreise",
    "Paid entry",
    "Indoors",
    "Look up the current exhibition and shop for tickets only through the museum’s listed options."
  ),
  murnauTown: venue(
    "Murnau pedestrian center",
    "https://www.tourismus.murnau.de/poi/fussgaengerzone-murnau",
    "Free entry",
    "Outdoors",
    "Use the pedestrian streets around the town hall as a flexible meeting point."
  ),
  murnauCastle: venue(
    "Schloßmuseum Murnau",
    "https://schlossmuseum-murnau.de/de/informationen-service/",
    "Paid entry",
    "Indoors",
    "Check admission and pick a collection. The museum’s hours differ from the Münter-Haus."
  ),
  murnauHouse: venue(
    "Münter-Haus",
    "https://www.muenter-stiftung.de/de/das-munter-haus-2/",
    "Paid entry",
    "Indoors",
    "Check its current visiting hours first and leave time between the two museums."
  ),
} as const;

export const dayTripOutings = [
  [
    "augsburg-square-fuggerei",
    "Augsburg",
    "Old squares and a neighborhood with its own gates",
    "Culture",
    155,
    ["augsburgSquare", "augsburgFuggerei"],
    "Meet at Rathausplatz and take a few minutes to look at the buildings across the open square. Walk on to the Fuggerei and see how the scale changes inside its smaller streets and courtyards.",
  ],
  [
    "augsburg-palace-square",
    "Augsburg",
    "Paintings above Maximilianstraße",
    "Culture",
    140,
    ["augsburgPalais", "augsburgSquare"],
    "Give one room in the Schaezlerpalais most of your time. When you leave, follow Maximilianstraße toward the town hall and look for the architectural details you might have walked past earlier.",
    "augsburgSquare",
  ],
  [
    "augsburg-fuggerei-palace",
    "Augsburg",
    "Two Augsburg interiors a short walk apart",
    "Culture",
    200,
    ["augsburgFuggerei", "augsburgPalais"],
    "Start with the everyday scale of the Fuggerei. Save the palace for the afternoon and compare how the two visits use rooms, courtyards and entrances.",
  ],
  [
    "landshut-gate-garden",
    "Landshut",
    "From a riverside gate to a hillside garden",
    "Free entry",
    130,
    ["landshutGate", "landshutGarden"],
    "Start at the Ländtor and walk through the old town before going uphill. Give yourself the option to stop at the garden paths rather than turning the afternoon into a long hike.",
  ],
  [
    "landshut-castle-garden",
    "Landshut",
    "A castle tour and a pause in the Hofgarten",
    "Culture",
    170,
    ["landshutCastle", "landshutGarden"],
    "Choose the castle tour first and take its time as the anchor. Leave the nearby garden as a flexible finish so you can stay outdoors as long as the weather allows.",
    "landshutGarden",
  ],
  [
    "landshut-gate-castle",
    "Landshut",
    "See Landshut from the river and above the roofs",
    "Culture",
    175,
    ["landshutGate", "landshutCastle"],
    "Start at the old gate and pick out the castle above the streets before going up. Once you get there, look back for the route you took through town.",
  ],
  [
    "toelz-street-isar",
    "Bad Tölz",
    "Painted façades before a walk along the Isar",
    "Free entry",
    115,
    ["toelzStreet", "toelzIsar"],
    "Take your time along Marktstraße and choose one façade to look at closely. Then head to the river for a walk with a clear turnaround point and no indoor opening hours to plan around.",
  ],
  [
    "toelz-museum-isar",
    "Bad Tölz",
    "The river as seen from the town museum",
    "Culture",
    150,
    ["toelzMuseum", "toelzIsar"],
    "Look for stories of timber rafting in the museum, then take that history outside to the Isar. Make the river section as short or long as conditions allow.",
    "toelzIsar",
  ],
  [
    "schliersee-shore-church",
    "Schliersee",
    "From the water to the village church",
    "Free entry",
    105,
    ["schlierseeShore", "schlierseeChurch"],
    "Begin by the lake and pick a nearby stretch you can take at your own pace. If St. Sixtus is open to visitors, end there for a quiet indoor stop.",
    "schlierseeChurch",
  ],
  [
    "schliersee-museum-shore",
    "Schliersee",
    "A farm village and a lakeside finish",
    "Family",
    195,
    ["schlierseeMuseum", "schlierseeShore"],
    "Start at the open-air museum in Neuhaus when it is in season. Give the village most of your time, then take the train one stop back to Schliersee for a short look at the lake if daylight remains.",
    "schlierseeShore",
  ],
  [
    "schleissheim-aircraft-and-gardens",
    "Oberschleißheim",
    "From a flight hangar to a palace garden",
    "Family",
    170,
    ["schleissheimHangar", "schleissheimGardens"],
    "At the Flugwerft, pick one aircraft everyone wants to see before trying to cover the museum. Then take the afternoon outside in the Hofgarten. If the light is going, leave the garden for a warmer day.",
    "schleissheimGardens",
  ],
  [
    "poing-park-and-lake",
    "Poing",
    "A park walk that ends by the lake",
    "Free entry",
    90,
    ["poingPark", "poingLake"],
    "Follow the paths north through Bergfeldpark, keeping time for the play areas or a slow walk. Make the lake your turnaround point and check the next train before leaving the shore.",
  ],
  [
    "schleissheim-palace-and-gardens",
    "Oberschleißheim",
    "See the palace, then follow the garden axis",
    "Culture",
    150,
    ["schleissheimPalace", "schleissheimGardens"],
    "Choose one part of the palace as the indoor visit. Afterwards, follow the main line of the gardens and see how the perspective changes as you move away from the façade.",
  ],
  [
    "poing-wildpark-and-lake",
    "Poing",
    "A wildlife morning with an optional lakeside finish",
    "Family",
    210,
    ["poingWildpark", "poingLake"],
    "Make the Wildpark the main outing and book it around the park’s last admission. The lake is across town, so only continue there if you still feel like another walk. Otherwise, head back to the station.",
    "poingLake",
  ],
  [
    "schleissheim-palace-and-aircraft",
    "Oberschleißheim",
    "Two very different collections on a rainy day",
    "Culture",
    200,
    ["schleissheimPalace", "schleissheimHangar"],
    "Look at the palace interiors first and save most of the afternoon for the hangars. The transfer between sites is outdoors, so pick a day when both are open and allow time for the walk.",
  ],
  [
    "starnberg-shore-garden",
    "Starnberg",
    "From the lake to a quiet garden",
    "Free entry",
    110,
    ["starnbergShore", "starnbergGarden"],
    "Get off at the lake station and walk to the shore before deciding how far you want to go. Once the group has had enough wind off the water, turn uphill to the Schlossgarten. If the garden gates are already closed, take the next train from the lakeside station.",
    "starnbergGarden",
  ],
  [
    "herrsching-park-promenade",
    "Herrsching",
    "An Ammersee afternoon with no timetable but the train",
    "Free entry",
    100,
    ["herrschingPark", "herrschingShore"],
    "Meet by the little castle in the Kurpark. Start walking along the shore once everyone is there. Each person gets to call one stop, whether it’s a bench, a photo or something warm to drink. Turn back with time for the train.",
  ],
  [
    "dachau-galleries",
    "Dachau",
    "Two museums on the same hill",
    "Culture",
    150,
    ["dachauGallery", "dachauMuseum"],
    "Pick a landscape at the Gemäldegalerie and notice what it leaves outside the frame. At the Bezirksmuseum, look for a detail of everyday life from the same region and bring the two impressions together on the way home.",
  ],
  [
    "freising-square-hill",
    "Freising",
    "Two squares and a break above the old town",
    "Free entry",
    105,
    ["freisingSquare", "freisingHill"],
    "Start at Marienplatz and spend a little time following the sound of the Moosach. Go up to the Domplatz once everyone arrives. The lift is an option if it’s running, and the trip needs no museum ticket.",
  ],
  [
    "ffb-abbey-amper",
    "Fürstenfeldbruck",
    "From the abbey courtyards to the Amper",
    "Outdoors",
    130,
    ["ffbAbbey", "ffbTown"],
    "From the station go to the abbey first, while everyone still has time to look around. Follow the town side of the Amper for the second half and decide by the river whether to carry on into the center.",
  ],
  [
    "tegernsee-art-shore",
    "Tegernsee",
    "One exhibition and a stretch of lakeshore",
    "Culture",
    150,
    ["tegernseeArt", "tegernseeShore"],
    "Give the exhibition the first part of the afternoon. Afterwards, pick a stretch of shoreline close to town so the time you spend outside depends on the weather and how long you stayed in the museum.",
    "tegernseeShore",
  ],
  [
    "murnau-two-art-stops",
    "Murnau",
    "From the gallery to Gabriele Münter’s house",
    "Culture",
    175,
    ["murnauCastle", "murnauHouse"],
    "Choose two paintings at the Schloßmuseum and keep them in mind on the walk to the Münter-Haus. Seeing the rooms where an artist lived gives you a different place to think about the work. Look up both sets of opening hours before choosing a train.",
  ],
  [
    "andechs-lake-church",
    "Herrsching & Andechs",
    "Lakeshore first, abbey on the hill",
    "Culture",
    190,
    ["herrschingShore", "andechsChurch"],
    "Leave Herrsching station for the waterfront first. Then return to the station for the bus up to the abbey. Check the church’s public access and the bus back before deciding how long to spend by the lake.",
  ],
  [
    "starnberg-museum-shore",
    "Starnberg",
    "Stories about the lake before seeing it outside",
    "Family",
    145,
    ["starnbergMuseum", "starnbergShore"],
    "At the lake museum, ask everyone to choose one detail about how people used the lake. Take those discoveries outside on the promenade while you still have daylight.",
    "starnbergShore",
  ],
  [
    "dachau-outside",
    "Dachau",
    "Through the old town to the palace garden",
    "Free entry",
    100,
    ["dachauOldTown", "dachauGarden"],
    "Start among the streets around the town hall. Save the garden for the last part so you can linger if the sky is clear. The view and the garden are the plan, with the palace interior available as a separate visit.",
  ],
  [
    "freising-art-hill",
    "Freising",
    "A museum afternoon on Cathedral Hill",
    "Culture",
    155,
    ["freisingArt", "freisingHill"],
    "Start with the Diözesanmuseum’s current programme and leave the square for afterwards. Step outside to see where the museum sits above the town, then come down into the old streets at your own pace.",
    "freisingHill",
  ],
  [
    "ffb-museum-abbey",
    "Fürstenfeldbruck",
    "An abbey you can read from the inside out",
    "Culture",
    155,
    ["ffbMuseum", "ffbAbbey"],
    "Spend time with the abbey history in the museum first. Take one question about how the place worked into the courtyards and compare it with what you see outside. You can shorten the outdoor part if it’s raining.",
    "ffbAbbey",
  ],
  [
    "tegernsee-church-shore",
    "Tegernsee",
    "A short trip around the old monastery and the lake",
    "Free entry",
    120,
    ["tegernseeChurch", "tegernseeShore"],
    "Check whether you can step into St. Quirinus when you arrive. Afterwards, head down to the shore and see how much of the afternoon you want to spend outside before the train back.",
  ],
  [
    "murnau-town-museum",
    "Murnau",
    "A market street and an hour of art",
    "Culture",
    135,
    ["murnauTown", "murnauCastle"],
    "Walk through the center first and notice a few street or building details. At the museum, see what you recognize in the views of Murnau before choosing a room to spend longer in.",
  ],
  [
    "andechs-church-meal",
    "Herrsching & Andechs",
    "An Andechs visit built around lunch",
    "Food & film",
    120,
    ["andechsChurch", "andechsGasthof"],
    "Set the meal time around the bus back to Herrsching, then leave enough room to visit the church before lunch. Check the kitchen’s hours and menu, especially if you’re going as a group.",
  ],
  [
    "freising-two-museums",
    "Freising",
    "Local history below the hill, art above it",
    "Culture",
    190,
    ["freisingMuseum", "freisingArt"],
    "Begin in the Asam building with a local-history exhibition. Then head up to the Diözesanmuseum to see how its collection and current show tell a different story. Give one museum most of the time if the afternoon is short.",
  ],
  [
    "dachau-paintings-garden",
    "Dachau",
    "Landscape paintings, then a lookout",
    "Culture",
    130,
    ["dachauGallery", "dachauGarden"],
    "Pick one horizon in the gallery before heading outside. At the garden, look out from the hill and compare the real shape of the landscape with the one you had in mind.",
    "dachauGarden",
  ],
  [
    "starnberg-garden-museum",
    "Starnberg",
    "A garden stop followed by the lake museum",
    "Culture",
    145,
    ["starnbergGarden", "starnbergMuseum"],
    "Give the garden the daylight. Then move indoors for a longer stop at the museum and see how people made a life around the lake. Check that the garden and museum are open on the same afternoon.",
  ],
  [
    "ffb-town-museum",
    "Fürstenfeldbruck",
    "Town and river before the museum",
    "Family",
    170,
    ["ffbTown", "ffbMuseum"],
    "Start near the river in town, then head towards the old monastery for the museum. See if the stories you find inside help explain anything you noticed on the way.",
  ],
  [
    "tegernsee-church-art",
    "Tegernsee",
    "Church art and modern illustration",
    "Culture",
    130,
    ["tegernseeChurch", "tegernseeArt"],
    "Give the former monastery church a short visit, then go to the museum with enough time to look closely at its illustrations or temporary exhibition. If a service changes the first stop, head to the museum when it opens.",
  ],
] as const;
