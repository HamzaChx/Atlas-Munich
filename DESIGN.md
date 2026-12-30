# Atlas Munich as an illustrated city guide

Someone waiting for an appointment should be able to find a document checklist with one hand. Someone still planning the move should be able to browse without knowing the German name of a service.

## The first screen

Lead with one headline, one sentence, one button and one picture: Moroccan tea on a Munich balcony. Nothing else goes in the hero. On phones the button comes before the picture. Below it come six illustrated destinations and the WhatsApp group with its QR code, and nothing more.

## The Moroccan side

The site's identity comes from its content, never from patterns or motifs. Red (`--bloom`, `--tint-bloom`) is kept for the "From Morocco" note in guides. The WhatsApp panel wears WhatsApp's own green, and its QR code opens large on a click. Write a note as a markdown blockquote (`> ...`), and only for advice that is specific to Moroccans. Rules that apply to everyone stay in the text.

## Navigation

- On phones, keep Home, Guides, Ask, Map and Menu in reach. In a conversation, the composer takes that space and Menu moves to the header.
- Keep the language control visible, including in chat. Preserve the current path, search and selected topic across language changes.
- Start with a filterable list of guides. Respect the reader's saved view. A guide's card says one sentence and the fact that matters most, usually the deadline, never a cut-off summary. Keep the date, official source and preparation checklist close to the guide title. Only the papers everyone needs count towards "ready", and Home leads a returning reader back to the checklist they started.
- Open the full list with "Your first 30 days" on a cobalt card, twice the width of the others, with its steps as links. It shows the order of things, so it comes before the topics.
- A guide reads as one column: title, steps, one "Still have a question?" line, common questions, official links, what to read next. Beside it sits one pale cobalt card with the facts and the checklist (on a phone, above the steps). Papers that depend on the reader's case come last, under "If it applies". Steps are numbered only when their order matters. Guides with four sections or more get a list of them, under the card or, on a phone, folded above the first step. Do not repeat a prompt or link after every step.
- Show common questions by topic, with the drawings as buttons. On a wide screen the questions stay on the left and the answer opens beside them; on a phone it opens under its question. No drawers or pop-ups for reading. The first sentence of an answer is set large, so write it as the answer itself ("Hard, but doable.").
- On the map page, the map does the work: one search across every place, one "Near me" button and five topics above it. No further filters, and no list repeating the pins below it.
- In Ask, lead with the reader’s language and keep the Darija alongside it.

The header and mobile tabs float inside the viewport with room for device safe areas. Active destinations use a pale cobalt background. Ask uses a plain text button on desktop and a sun above its mobile label. The footer holds links only and opens each group on demand on phones.

Use the shared Button component or its buttonVariants helper for actions and links. Keep visible labels wherever space allows. For compact controls, use Phosphor with accessible labels.

## About

One screen, built like the first screen of Home: the title, two short paragraphs and two buttons on the left, the founders' photos on the right. No panels, no oversized type, no drawings.

## Visual system

Use warm paper (#FFFDF7), navy ink (#112445) and cobalt (#174FC5) for primary actions. Page titles are one short name in navy, the same word as in the navigation: no accent colour, no underline, no "Munich". Guides keep the city in `metaTitle`, for search engines and shared links. Use Archivo for titles and Hanken Grotesk for reading. Let illustrations carry detail, and keep text and controls on solid surfaces. The app uses one light palette, including the offline screen, install manifest and map. Keep text out of images so each label can wrap and translate.

Use the same page width, header, title treatment and button styles on every route. Keep the map heading out of the way on phones. Topics have one name each, from `categories`, and no colour of their own: only the illustrations, the guide tree and the map's pins use topic colours. Use white cards with a fine border for reading, but give each page one larger, coloured piece so it is never only a grid of equal white cards, cobalt for actions and a 44px minimum target for primary controls. Keep the bottom navigation visible on Ask until a conversation opens.

The cleanup drew on the Unslop design skill by Damir Sokolovsky (@heydamir), licensed under CC BY 4.0.

## Illustration sources

The built-in image generation tool produced three transparent originals. The project serves optimized WebP assets from `public/illustrations/`. The hero is `balcony.webp`, generated with the skyline as its style reference. The skyline is no longer used and is not in the repository. The six individual sprites are `housing.webp`, `paperwork.webp`, `health.webp`, `study.webp`, `work.webp` and `map.webp`.

<details>
<summary>Generation prompts</summary>

### Munich skyline

Create a single premium editorial travel illustration asset for the right side of a Munich city guide website. Wide landscape 3:2 composition, isolated freeform vignette on a fully TRANSPARENT background, no border, no lettering. Beautiful bold midcentury European travel poster meets contemporary hand screenprinted editorial illustration, crisp confident blocky graphic shapes with a tactile fine grain speckled ink texture within, angular cut-paper shapes and small charming hand drawn details. Limited, vibrant, fresh palette: rich cobalt ultramarine blue, deep ink navy, pale sky blue, cream paper, vermilion red-orange roof tiles, leafy kelly greens, warm golden yellow. A panoramic Munich skyline in the sunshine. Clear distinctive twin tall red brick Frauenkirche towers with dark teal onion domes near center right, pastel gabled houses with orange terracotta rooftops and little windows, a gothic town hall spire. Behind the buildings a golden yellow big round sun a bit to the left, a few loose flat pale-blue clouds, a few simple navy flying bird strokes, and distant dramatic pale blue and white snow-topped Bavarian Alps. Across the lower third is a prominent side view blue and ivory vintage electric Munich TRAM heading left across a graceful stone arched bridge spanning the blue Isar river with broken horizontal blue hand-printed strokes of reflection. Lush stylized trees and shrubs frame both sides, a few orange flowers in foreground. The illustration should have an organic silhouette all around like a spot illustration with open transparent sky above, the edges end naturally in little brushy foliage and a few rough strokes of water underneath, completely contained without cropping. Fill the canvas with the scene, minimal clear margin around it. Sophisticated, cheerful, sunny, beautiful, collectible graphic art. No text, no headings, no UI, no lettering, no background rectangle, no glow, no photorealism, no gradients.

### Tea on a balcony

Wide 3:2 editorial screen print illustration in the style of a midcentury European travel poster, isolated freeform vignette on a fully TRANSPARENT background. In the foreground, large and clearly the subject: a small round table on a Munich balcony with a silver Moroccan teapot, two small glasses of amber mint tea with fresh mint leaves, and a small plate of dates. Red geraniums on the simple balcony railing. Behind it, smaller: the twin red brick towers of the Frauenkirche with green onion domes, orange rooftops and pale snow-topped Alps under a big golden sun. Palette: cobalt, navy, cream, vermilion, leaf green, golden yellow. Flat bold cut-paper shapes, tactile ink grain like the reference, few details, calm open sky. Organic silhouette whose edges end naturally in foliage and brush strokes, fully contained without cropping. No people, no mosaic, no zellige, no geometric tile patterns, no lettering, no UI, no background rectangle, no gradients, no glow.

### Topic illustrations

A single sprite sheet of SIX separate isolated editorial spot illustrations for a city guide, on TRANSPARENT background. Wide landscape 3:2 sheet. EXACTLY 3 COLUMNS by 2 ROWS, equal square cells, each vignette centered in its cell and filling 75% of the cell with plenty of breathing space, leaving generous TRANSPARENT gutters. Nothing touches other objects or edges of cells. No visible grid, no words or letters whatsoever, no shadows or white borders. A cohesive series in the style of a midcentury European travel guide screen print, bold clean cut-paper flat graphic shapes with slightly irregular hand inked edges and subtle tactile grainy speckled ink texture. Rich limited palette of deep cobalt blue, midnight navy, cream, golden yellow, vermilion red-orange, leafy green. Sophisticated, joyful and legible, dynamic slightly tilted angles. Simple silhouettes, a few charming details.
TOP ROW from left to right:

1. A golden yellow Munich apartment house with bright vermilion orange tiled roof, blue windows with shutters and little leafy bushes on each side.
2. Open vivid cobalt blue file folder with cream registration papers sticking out, red round seal, yellow pencil at a jaunty angle.
3. Green teal vintage doctor bag with a white medical plus on its side and a looping navy stethoscope.
   BOTTOM ROW left to right:
4. A dark navy graduation cap and golden tassel atop a small stack of three colorful books.
5. An orange leather briefcase with a handle and two yellow clasps, behind it a dark blue closed laptop slightly visible.
6. A folded light green and cream city map with blue river and a big bright vermilion red location pin standing upright on it.
   All 6 objects must be separate, fully visible, placed in precise 3 x 2 grid. No background shapes. No fonts, no labels, no text, no 3D, no gloss, no drop shadows.

</details>
