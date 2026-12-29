# Atlas Munich 3D Guides preview

This standalone design prototype uses Three.js to turn the six existing Guides categories into buildings. Each building opens a cutaway room, with guides attached to objects such as a rental notice, a chalkboard planner, or a market letterbox. The guide panel reads titles, summaries, sections and document lists directly from the site's English content. The standalone preview shares its Three.js scene with the localized Guides page.

From the repository root, install the prototype's dependencies and build the artifact.

```sh
npm ci
npm ci --prefix prototypes/guides-3d
npm run --prefix prototypes/guides-3d build
```

Open `dist/index.html` in a browser. The HTML embeds the model, styles, fonts and guide data. It can be opened from disk. Full articles and official source links open their original websites.

Run `npm run --prefix prototypes/guides-3d preview` to serve the same artifact at `http://127.0.0.1:4317/`. The guide directory works with keyboard controls and without WebGL. The neighborhood is an illustration of the topics.

Choose **First 30 days** for seven optional stops drawn from the existing arrival and topic guides. Each stop links to its full guide and shows the papers to prepare. The camera restores the town view when you leave a room. Object feedback, camera transitions, and periodic tram and awning motion respect the browser’s reduced-motion preference.

## Architectural references

The scene is an imaginary neighborhood. The models and floor plans are original interpretations built from geometry.

- The shared flat and market stalls draw from the small houses and market stands around [Wiener Platz](https://stadt.muenchen.de/infos/muenchner-plaetze?lang=de).
- The civic hall draws from the [Neues Rathaus](https://www.muenchen.de/en/sights/attractions/new-town-hall) arcades and clock tower.
- The clinic takes cues from Munich's historic [Schwabing hospital campus](https://www.muenchen-klinik.de/krankenhaus/schwabing/profil/geschichte-des-klinikum-schwabing/).
- The university draws from the [LMU main building](https://www.standorte.lmu.de/campus-geschwister-scholl-platz/) and the idea of a tiered lecture hall.
- The job centre draws from the former factory district at [Werksviertel-Mitte](https://www.muenchen.de/freizeit/werksviertel-mitte).

Reference photos, surveyed plans and institution branding are outside the artifact.
