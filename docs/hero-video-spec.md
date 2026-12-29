# Hero film spec: "One Pour"

Replacement for `public/hero/hero-loop.mp4`. Written 2026-12-28. Every prompt in a code block is ready to paste.

## 1. The idea

**One glass of mint tea is poured without stopping while Munich changes around it.**

The pot, the hand, the stream and the glass never move in the frame. Every two to three seconds the world behind them cuts: an empty room with a suitcase, a waiting hall, a U-Bahn platform, a hill above the city, a living room full of people. The glass fills a little more in each place. In the last one it is full, and a newcomer's hand takes it.

Why this one:

- **It performs the headline.** "Pour the tea. We'll walk you through Munich." is the film, shot for shot.
- **It holds attention with one trick.** The eye locks onto a stream that never breaks, so each change of world is a small surprise. A tea tray on a U-Bahn bench is an image people remember.
- **It is the product story.** Each place is a problem the site helps with. Someone is pouring for you in all of them.
- **It suits video models.** No walking, no faces, no crowds, no camera moves. Five short clips, each replaceable on its own.
- **It loops on a cut.** The film already runs on hard cuts, so full glass to empty glass reads as the next cut. No dissolve needed.

### What the current film gets right and wrong

Keep: the opening close-up of the pour, the lamplit brown and gold, the silence.

Fix:

| Problem                                                      | Effect                                                                         |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| The film never leaves the living room                        | The second half of the headline is never shown                                 |
| Club jersey with visible FC Bayern, Telekom and adidas marks | Third-party trademarks on your homepage, and the brightest colour in the frame |
| The hug happens behind the headline                          | Text and faces compete                                                         |
| Landscape only, centre-cropped on phones                     | Tea for about two seconds, then mostly the jersey                              |
| 1280 x 720, stretched to full width                          | Soft on laptops and larger screens                                             |
| A crowd of about 15 generated people                         | The more faces, the more chances to look artificial                            |

### How similar sites open

I read six homepages: Handbook Germany, Integreat, Simple Germany, Settle in Berlin, IamExpat and Localyze. They open with a service statement, a founder portrait, app badges or statistics. From the page text, none showed a hero film, a specific place, or a moment a newcomer would recognise. That is the gap this film takes. (Page text can hide video elements, so check visually before claiming it publicly.)

## 2. Shot list

12 seconds, 24 fps, 5 shots, silent.

| #   | Time        | Place                                                                            | Tray stands on          | Background motion                        | Fill      | Site area        |
| --- | ----------- | -------------------------------------------------------------------------------- | ----------------------- | ---------------------------------------- | --------- | ---------------- |
| 1   | 0.0 to 2.8  | Bare rented room at blue hour, one suitcase, one unlit bulb                      | Sealed moving box       | Tram light slides across the wall        | 5 to 25%  | Housing          |
| 2   | 2.8 to 4.8  | Public office waiting hall, late, rows of empty chairs, one person with a folder | Metal waiting bench     | The person looks up                      | 25 to 45% | Paperwork        |
| 3   | 4.8 to 6.8  | Underground platform                                                             | Platform bench          | Train rushes in, steam bends sideways    | 45 to 62% | Work, university |
| 4   | 6.8 to 9.0  | Grassy hill at last light, old town with the Frauenkirche towers, faint Alps     | Folded wool blanket     | Friends sit down, grass moves            | 62 to 80% | The map          |
| 5   | 9.0 to 12.0 | Warm living room, friends in soft focus                                          | Low carved wooden table | Pour ends, a second hand takes the glass | 80 to 95% | Community        |

The colour temperature carries the emotion: cold blue, cool green-grey, mixed, gold, warm lamplight.

**Constants in every shot**

- Silver Moroccan teapot with a domed lid, engraved, slightly worn.
- One clear tea glass with a gold engraved band. Pale amber-gold tea, fine foam, one sprig of mint.
- Small round engraved brass tray.
- Pourer: right hand and forearm only, **dark green wool sleeve**. This is the brand green, and it stands for Atlas.
- Newcomer, shot 5 only: one hand, **muted brick-red knit cuff**. Green pours, red receives, gold is the tea: the colours of the logo.

## 3. Framing

Measured on the running site in English, French and German.

### Landscape master, 16:9

| Element                        | Position in frame          |
| ------------------------------ | -------------------------- |
| Stream                         | Vertical, x = 70%          |
| Spout tip                      | y = 22%                    |
| Glass rim / base               | y = 60% / 78%              |
| Pot and arm                    | Enter from the upper right |
| Copy zone, keep dark and plain | x 0 to 57%, y 40 to 92%    |
| Controls zone, keep dark       | x 82 to 100%, y 80 to 100% |
| Header strip, keep calm        | y 0 to 8%                  |

### Portrait master, 9:16

Compose it separately. Do not crop the landscape film. On a 390 x 844 phone the German headline starts at 29% of the height and the copy runs to 87%, so the pour has to live in the top quarter.

| Element                      | Position in frame                                    |
| ---------------------------- | ---------------------------------------------------- |
| Stream                       | Vertical, x = 58%                                    |
| Spout tip                    | y = 10%                                              |
| Glass rim / base             | y = 20% / 28%                                        |
| Below the tray, y 30 to 100% | The front of whatever holds the tray, in deep shadow |
| Side margins                 | Nothing important in the outer 10%                   |

On very short phones the headline will still overlap the glass. The colour wash keeps it readable.

### Brightness

- The site lays a brown wash over the film at 46% opacity. The current film needs it.
- Keep every part of the copy zone **below sRGB grey 140**. The wash can then drop to about 30% with body copy still at 4.5:1, and the film will look noticeably richer.
- Shots 2 and 4 are the risk: fluorescent light and sky. Put both in the upper right, never lower left.

## 4. Workflow

1. **Make one anchor still** (section 5). Retry until pot, hand, glass and stream are perfect. Everything inherits from it.
2. **Edit the anchor into five start frames**, changing only background, support, light and tea level. Do not generate them from scratch, or the stream will jump at the cuts.
3. **Make five end frames** by editing each start frame, changing only the tea level. For shot 5, the hand has taken the glass.
4. **Animate each pair**, first frame to last frame, 5 seconds each. Draft at low resolution, then render finals.
5. **Trim** the best 2 to 3 seconds of each and join with hard cuts.
6. **Repeat for 9:16** with its own anchor.

For shot 4, attach your own photo of the skyline as a reference. Models invent the Frauenkirche, and people in Munich will notice.

### Which model

This market moves fast and most "best of 2026" lists are already out of date. As of today, from Runway's and Google's developer docs:

| Model                       | Why                                                                | Watch out                                                                        |
| --------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| **Kling 4.5, first choice** | First and last frame together, 1080p, 3 to 45 s, 480p drafts       | Audio is always on, so strip it at export. Portrait needs a portrait input frame |
| **Gemini Omni 1.2 Flash**   | First and last frame for 3 to 10 s clips, up to 6 reference images | 1080p and 4K are upscaled                                                        |
| **Seedance 2.6**            | Up to 4K and 30 s, takes image references                          | I could not confirm first and last frame support                                 |

Veo 3.1 preview, which many guides still recommend, was shut down in the Gemini API on 22 October 2026.

## 5. Prompts: landscape

Kling's own guide advises against negative instructions, so these describe what should be there. If your tool has a separate negative field, use the one at the end of this section.

### Anchor still

```text
Cinematic photograph, 16:9. A hand pours Moroccan mint tea from height. The right hand and forearm, in a dark green wool sleeve, enter from the upper right corner holding an engraved silver Moroccan teapot with a domed lid, slightly worn. A thin, unbroken, perfectly vertical stream of pale amber-gold tea falls at 70 percent of the frame width, from the spout tip in the upper quarter down into a single clear tea glass with a gold engraved band. The glass stands on a small round engraved brass tray in the lower right. A little tea with fine foam in the bottom of the glass, one sprig of fresh mint, a light curl of steam.

The left half of the frame is empty, dark and out of focus, with no objects of interest. The lower left is in deep shadow.

Eye-level camera, 65mm lens, f/2, sharp focus on stream and glass, background softly blurred but recognisable. Warm side light from the right rims the stream and the glass. Rich browns, brass and amber, natural skin, fine film grain, true-to-life materials. Plain unbranded objects and clothing, blank surfaces.
```

### Start frames (edit the anchor)

Put this first in every edit:

```text
Keep the hand, green sleeve, teapot, stream, glass, tray, camera, lens and framing exactly as they are, pixel for pixel in the same position. Change only what is described here:
```

Then add one of these.

**Shot 1, the empty room**

```text
The brass tray stands on a sealed plain cardboard moving box. Behind it, a small empty rented room in an old Munich apartment building at blue hour: bare walls, wooden floor, a tall window with cold blue light, one upright suitcase, a bare unlit bulb. Lonely, quiet, clean. Cold blue background against the warm light on the tea. Glass 5 percent full.
```

**Shot 2, the waiting hall**

```text
The brass tray stands on the metal seat of a row of waiting-room chairs. Behind it, a large German public office waiting hall near closing time: long rows of empty chairs, a corridor of closed doors, cool green-grey light from ceiling panels in the upper right only. One person in a winter coat sits far away with a paper folder on their lap, out of focus. All screens and signs are dark and blank. Glass 25 percent full.
```

**Shot 3, the platform**

```text
The brass tray stands on a simple platform bench. Behind it, an invented modern underground station: curved dark walls, wide platform, a line of soft lamps receding into the distance, an empty track. Deep blue shadows with small pools of warm light. All signs and panels are blank. Glass 45 percent full.
```

**Shot 4, the hill**

```text
The brass tray stands on a folded wool blanket on a grassy hilltop. Behind it, a wide view over Munich at last light: low rooftops, the two brick towers of the Frauenkirche with their green copper domes small on the horizon in the right half of the frame, a faint line of the Alps beyond. The golden sky is confined to the upper right. The left side and the grass are in deep shade. A few friends sit on the grass in the distance, out of focus. Glass 62 percent full.
```

**Shot 5, home**

```text
The brass tray stands on a low carved wooden table. Behind it, a lived-in apartment living room at night: two warm lamps, a woven rug, patterned cushions, four or five friends talking and laughing, strongly out of focus, seen as warm shapes rather than faces. Amber light everywhere, deep brown shadows on the left. Glass 80 percent full.
```

### Motion prompts (first frame plus last frame)

Put this first in every motion prompt:

```text
Locked-off tripod shot, the camera is completely still. One continuous take. The hand holds the teapot steady and the tea keeps pouring in a thin, smooth, unbroken vertical stream that stays in exactly the same position. The tea level in the glass rises slowly and evenly, with fine foam and small ripples. Real-time speed, natural physics, steady exposure.
```

Then add one line:

```text
Shot 1: Steam rises gently. In the background, light from a passing tram slides slowly across the bare wall.
```

```text
Shot 2: Steam rises gently. Far in the background, the seated person slowly lifts their head and looks toward the light.
```

```text
Shot 3: In the background, an underground train rushes in from the right with soft streaks of light. The steam bends to the left in the moving air. The tea stream stays steady.
```

```text
Shot 4: Long grass moves in a light wind. In the background, friends sit down together on the grass. The last sunlight glows through the tea.
```

```text
Shot 5: For the first second the tea keeps pouring. Then the teapot tips back gently, the stream thins and ends with one last drop, and the pot leaves the frame at the upper right. Another person's hand, in a muted brick-red knitted cuff, enters from the right, takes the full glass by its rim and lifts it slowly out of the frame. The friends behind keep laughing softly.
```

### Negative field, only if your tool has one

```text
camera movement, zoom, cuts, broken or curved stream, spilling, extra fingers, deformed hand, readable text, letters, signs, logos, sports jersey, brand marks, watermark, beer, bottles, face in focus, oversaturated colours, lens flare, slow motion, cartoon, 3D render
```

## 6. Prompts: portrait

Use the same shots and motion prompts with a new anchor.

```text
Cinematic photograph, vertical 9:16. In the top quarter of the frame, a right hand in a dark green wool sleeve enters from the upper right holding an engraved silver Moroccan teapot. A thin, unbroken, perfectly vertical stream of pale amber-gold tea falls into a single clear tea glass with a gold engraved band, standing on a small round engraved brass tray. Spout, stream and glass all sit between 8 and 29 percent of the frame height, slightly right of centre.

Everything below the tray is the plain front of the object that holds it, falling into deep shadow, calm and nearly black by the lower half, with no other objects.

Eye-level camera, 65mm lens, f/2, sharp focus on stream and glass, background softly blurred but recognisable around the glass. Warm side light from the right. Rich browns, brass and amber, fine film grain, true-to-life materials. Plain unbranded objects, blank surfaces.
```

## 7. Quick test: one prompt, one generation

Use this to judge the idea before doing the full workflow. The stream will probably jump at the cuts, so treat it as a sketch.

```text
12-second cinematic film, 16:9, five shots joined by hard match cuts. In every shot the framing is identical: a right hand in a dark green wool sleeve enters from the upper right with an engraved silver Moroccan teapot and pours a thin, unbroken vertical stream of amber mint tea into one gold-banded glass on a small brass tray. Stream and glass stay in exactly the same place, right of centre. Only the world behind changes, and the glass is fuller each time. The left half stays dark and out of focus. Locked camera, 65mm, shallow depth of field, warm side light, fine film grain.

Shot 1 (0 to 3 s): on a cardboard moving box in an empty rented room at blue hour, one suitcase by the window.
Shot 2 (3 to 5 s): on a metal seat in a large empty public office waiting hall, cool light, one distant person with a folder.
Shot 3 (5 to 7 s): on a bench in an underground station as a train rushes in and the steam bends.
Shot 4 (7 to 9 s): on a blanket on a grassy hill at last light, Munich and the two domed towers of the Frauenkirche in the distance, faint Alps.
Shot 5 (9 to 12 s): on a low carved table in a warm living room with friends in soft focus. The pour ends, and a hand in a brick-red knitted cuff takes the full glass.

Plain unbranded clothing, blank signs, no music, no speech.
```

## 8. Two alternatives

### B. "The tray is the city"

The most magical option, and the riskiest to generate. Tea overflows onto an engraved brass tray, runs along the engraving and becomes the Isar. Tiny brass rooftops light up as it passes, and steam turns to morning fog. Choose it if you want spectacle over story.

```text
One continuous macro shot, 10 seconds, 16:9. A thin stream of amber mint tea falls into a full gold-banded glass on a large round brass tray, right of centre. The tea spills gently over the rim and flows into the engraved lines of the tray. The camera glides low and slowly along the flow. The engraving is a finely chased city plan: the tea becomes a winding golden river, and tiny brass rooftops and two small domed church towers catch the light one after another as it passes. Steam drifts between them like morning fog. The left half of the frame stays dark brown and out of focus. Macro lens, warm low side light, real metal and real liquid, fine film grain. No text.
```

### C. "Every door"

The most emotional option, and the most conventional. We follow a newcomer from behind through a chain of doors, each opening onto the next part of Munich, until the last one opens onto light and tea.

```text
One continuous tracking shot, 12 seconds, 16:9. The camera follows close behind a young adult in a brick-red knitted sweater and dark coat, pulling a suitcase, seen only from behind, right of centre. They open an apartment building door and step straight onto an underground platform, pass through the train doors into a public office corridor, then push open a last wooden door into a warm living room, where friends turn and one holds out a glass of mint tea. The light moves from cold blue to warm amber. Steady gliding camera, 35mm lens, natural motion, fine film grain. The left side stays dark and simple. Plain unbranded clothing, blank signs.
```

## 9. Accept or reject

Reject a clip if any of these fail.

- [ ] At each cut, stream and rim stay in place to within about 1% of the frame width.
- [ ] The stream never breaks, bends or passes outside the glass before shot 5.
- [ ] The tea level only goes up.
- [ ] Five fingers, a believable grip, the same sleeve and pot throughout.
- [ ] No readable text, gibberish lettering, logos or brand marks.
- [ ] No alcohol anywhere, including the hill and the living room.
- [ ] The tea looks right to someone who makes it: colour, foam, height, mint.
- [ ] The Frauenkirche has two towers with round green domes, at a believable size.
- [ ] The headline is readable on the brightest frame, in all three languages.
- [ ] The first frame works alone. It is the poster, and the only thing people with reduced motion or data saver see.
- [ ] The place in each shot is recognisable within one second with the sound off.

## 10. Export and integration

| File                                          | Size                                 | Budget         |
| --------------------------------------------- | ------------------------------------ | -------------- |
| `hero-loop.mp4`                               | 1920 x 1080, 24 fps, H.264, no audio | 3.5 MB or less |
| `hero-loop-portrait.mp4`                      | 720 x 1280, 24 fps, H.264, no audio  | 1.8 MB or less |
| `hero-poster.jpg`, `hero-poster-portrait.jpg` | First frame of each                  | 150 KB or less |

The current file is 1.9 MB. Join and encode, adjusting each `-ss` to the best moment of its clip:

```bash
ffmpeg -ss 1 -t 2.8 -i s1.mp4 -ss 1 -t 2 -i s2.mp4 -ss 1 -t 2 -i s3.mp4 \
  -ss 1 -t 2.2 -i s4.mp4 -ss 1 -t 3 -i s5.mp4 \
  -filter_complex "[0:v]fps=24,scale=1920:1080,setsar=1[a];[1:v]fps=24,scale=1920:1080,setsar=1[b];[2:v]fps=24,scale=1920:1080,setsar=1[c];[3:v]fps=24,scale=1920:1080,setsar=1[d];[4:v]fps=24,scale=1920:1080,setsar=1[e];[a][b][c][d][e]concat=n=5:v=1:a=0[v]" \
  -map "[v]" -an -c:v libx264 -profile:v high -preset slow -crf 24 \
  -pix_fmt yuv420p -movflags +faststart hero-loop.mp4
```

Raise `-crf` if the file is over budget.

Changes needed in `src/components/home/HeroStage.tsx`:

1. Serve the portrait film and poster on portrait screens.
2. Re-measure contrast, then lower the wash from 46% toward 30%.
3. Update the comment about the last frame dissolving into the first.

The load push-in and scroll drift already come from CSS, which is another reason to keep the camera still.

## 11. Rights and disclosure

Not legal advice.

- **AI disclosure.** EU transparency rules for realistic AI-generated media have applied since 2 August 2026. Whether this film counts as a "deep fake" under Article 50 is debatable, but a small line such as "Film made with AI" near the play button or in the footer is cheap, and fits a site built on honesty.
- **Places.** Keep the station and office invented. Real station designs and transport branding can be protected.
- **People.** Do not use photos of real community members as references without their written consent.

## Sources

- [Runway: model list and specs](https://docs.dev.runwayml.com/guides/models/)
- [Google: Gemini Omni video](https://aistudio.google.com/docs/omni) and [Veo 3.1 shutdown notice](https://aistudio.google.com/docs/video)
- [Kling: 4.0 user guide](https://kling.ai/quickstart/kling-4-model-user-guide), used for prompt style, since I found no official 4.5 guide
- [web.dev: video performance](https://web.dev/learn/performance/video-performance) and [Mux: background video guidelines](https://www.mux.com/articles/guidelines-for-better-website-background-videos)
- [Technology.org: AI Act dates after the Digital Omnibus](https://www.technology.org/2026/10/13/eu-ai-act-deadlines-after-the-digital-omnibus-what-applies-from-december-2026-to-august-2028/)
- Sites compared: [Handbook Germany](https://handbookgermany.de/en), [Integreat](https://integreat-app.de/en), [Simple Germany](https://www.simplegermany.com), [Settle in Berlin](https://www.settle-in-berlin.com), [IamExpat](https://www.iamexpat.de), [Localyze](https://www.localyze.com)
