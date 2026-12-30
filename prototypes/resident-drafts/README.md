# Atlas desktop resident preview

A is the baseline. D and E explore different entry points for Home, Plans, Map and WhatsApp. The weekly edition adds a briefing, photo-led edition and neighborhood edition. Run the existing root dependency install, then build with:

    node prototypes/resident-drafts/build.mjs

Open dist/index.html.

## Which sections earn space

| Section                  | Editorial decision                                                                                                                                                                                        |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| What changed             | Launch with a few general city updates. Show the practical consequence, original source, and when information was checked.                                                                                |
| Getting around           | Keep a small service rail. Expire notices after their effective date and link to live operator information. [MVG](https://www.mvg.de/verbindungen/betriebsmeldungen?lang=de)                              |
| The weekend              | Feature a ready-made outing and a cheaper or shorter fallback. Show duration, booking, and what works in bad weather.                                                                                     |
| Tech & makers            | Rotate in public demos, workshops and application deadlines. Explain who can attend and what they can do there. [UnternehmerTUM](https://www.unternehmertum.de/events/?lang=de)                           |
| Around your neighborhood | Feature a development someone might see on their own street. Mark proposal, approval and completed change as distinct statuses. [Munich RIS](https://stadt.muenchen.de/infos/ratsinformationssystem.html) |
| From the community       | Add Moroccan and Arab cultural coverage and host-approved, one-off WhatsApp plans when there is a confirmed useful item.                                                                                  |

Start with the first three sections. Give tech and neighborhood coverage a rotating slot. Publish group plans as they come together. Use event submissions and correction links to improve sourcing before adding any user accounts.

## Pictures that add information

- Use a named place image for a story about that place. The Monacensia lead uses a photo of the Hildebrandhaus.
- Use dates, a route detail or text for service changes, deadlines and briefs. A historical image can work as a clearly labeled archive image.
- Use a route or landmark for plans. The Sendling treatment shows Flaucher. Prefer one use per issue and store creator, source, license and subject beside the file.
- Choose one relevant image rather than filling the issue with stock photography. Use original photos, explicitly authorized organizer images, or licensed material. Verify conditions at the file level. [Munich press photos](https://stadt.muenchen.de/infos/pressefotos.html) · [Wikimedia reuse guide](https://commons.wikimedia.org/wiki/Commons:Reuse)

| Prototype file | Creator       | Terms and source                                                                                                                                                           |
| -------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| monacensia.jpg | Fentriss      | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hildebrandhaus_der_Monacensia.jpg)             |
| tram.jpg       | Nino Barbieri | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/) · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Munich_-_Tram.jpg). Archive photo from 2004. |
| isar.jpg       | Rufus46       | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Isar_am_Flaucher_Muenchen-6.jpg)             |

The image files are Wikimedia thumbnail renditions. The page may crop their presentation via CSS. The licenses apply to the individual images.

## Actual website preview and weekly publishing

The English desktop homepage changes the arrival headline and adds the weekly action beside the first-month action. The existing homepage sections, guide routes, and map route are used as before. The actual preview routes offer three layouts each.

- **This week:** editorial edition, city briefing, and weekend front page.
- **Plans:** magazine feature, story chapters, and neighborhood letters.

The preview draws all news variants from src/data/resident-edition.ts. For a live pilot, collect candidate items on Wednesday, verify the sources Thursday, and publish the issue Thursday afternoon. Give each issue a date and archive it before replacing the current issue. Verify cancellation and transit details before the weekend. One editor can update the content file and publish through the normal deployment workflow. If this becomes a repeated workload, schedule publication of a reviewed issue and automate retrieval only for sources whose access and reuse terms allow it. The preview has no scheduled job or automatic news ingestion.

The editorial layout uses Fentriss's CC0 exterior photograph of the Hildebrandhaus, credited on the page. The Sendling story uses Rufus46's CC BY-SA 3.0 Flaucher photograph with a link to the original, the license and a display crop notice. Other story illustrations come from the Atlas asset library. Review the license and intended use before adding each new photograph, including whether the intended crop or other edit triggers a share-alike obligation for the adapted image.
