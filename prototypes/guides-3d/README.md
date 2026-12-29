# Atlas Munich 3D Guides preview

This standalone design prototype uses Three.js to turn the six existing Guides categories into buildings. Each building opens a cutaway room, with one folder per guide. The guide panel reads titles, summaries, sections and document lists directly from the site's English content.

From the repository root, install the prototype's dependencies and build the artifact.

```sh
npm ci --prefix prototypes/guides-3d
npm run --prefix prototypes/guides-3d build
```

Open `dist/index.html` in a browser. The HTML embeds the model, styles, fonts and guide data. It can be opened from disk. Full articles and official source links open their original websites.

Run `npm run --prefix prototypes/guides-3d preview` to serve the same artifact at `http://127.0.0.1:4317/`. The guide directory works with keyboard controls and without WebGL. The neighborhood is an illustration of the topics.
