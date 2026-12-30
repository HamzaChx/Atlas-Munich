import React from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Coffee,
  MapPin,
  Sparkles,
  TrainFront,
} from "lucide-react";
import { links } from "./data.js";

export const photoCredits = {
  monacensia: [
    "Fentriss",
    "CC0 1.0",
    "https://commons.wikimedia.org/wiki/File:Hildebrandhaus_der_Monacensia.jpg",
    "https://creativecommons.org/publicdomain/zero/1.0/",
  ],
  tram: [
    "Nino Barbieri",
    "CC BY-SA 2.5",
    "https://commons.wikimedia.org/wiki/File:Munich_-_Tram.jpg",
    "https://creativecommons.org/licenses/by-sa/2.5/",
  ],
  isar: [
    "Rufus46",
    "CC BY-SA 3.0",
    "https://commons.wikimedia.org/wiki/File:Isar_am_Flaucher_Muenchen-6.jpg",
    "https://creativecommons.org/licenses/by-sa/3.0/",
  ],
};

const desks = [
  [
    "Getting around",
    TrainFront,
    "Changes to trams, buses, and trains that could affect your plans.",
    "MVG notices",
    links.mvg,
  ],
  [
    "Tech & makers",
    Sparkles,
    "Public demos, meetups, workshops, and deadlines from Munich’s tech scene.",
    "Upcoming tech events",
    links.tech,
  ],
  [
    "Around your neighborhood",
    MapPin,
    "Local proposals and decisions, with their current status and the affected area.",
    "Munich council records",
    "https://stadt.muenchen.de/infos/ratsinformationssystem.html",
  ],
];

function Out({ href, children }) {
  return (
    <a className="external" href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export function Photo({ name, assets, alt, label }) {
  const [creator, license, source, terms] = photoCredits[name];
  return (
    <figure className="news-photo">
      <img src={assets[name]} alt={alt} />
      <figcaption>
        {label && <>{label} · </>}
        <a href={source} target="_blank" rel="noreferrer">
          {creator}
        </a>{" "}
        ·{" "}
        <a href={terms} target="_blank" rel="noreferrer">
          {license}
        </a>
      </figcaption>
    </figure>
  );
}

export function NewsDesks() {
  return (
    <section className="news-desks" aria-labelledby="desks-heading">
      <h2 id="desks-heading">Follow what matters to you</h2>
      <div>
        {desks.map(([title, Icon, description, label, href]) => (
          <article key={title}>
            <Icon aria-hidden="true" size={23} />
            <h3>{title}</h3>
            <p>{description}</p>
            <Out href={href}>{label}</Out>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ExtraEdition({ variant, updates, assets, openPlan, Card }) {
  if (variant === 3)
    return (
      <div className="news-split">
        <div>
          <h2>The city, at a glance</h2>
          <p className="news-caption">Four short reads with the source in reach.</p>
          <div className="news-ledger">
            {updates.map((item) => (
              <Card key={item.id} update={item} />
            ))}
          </div>
        </div>
        <aside className="news-rail">
          <CalendarDays size={26} aria-hidden="true" />
          <h2>Dates to check</h2>
          <p>Browse current schedules for a show, workshop, or public demo.</p>
          <Out href="https://www.gasteig.de/veranstaltungen/">Gasteig programme</Out>
          <Out href={links.tech}>EntrepreneurTUM events</Out>
          <Out href={links.mvg}>Transport changes</Out>
        </aside>
      </div>
    );

  if (variant === 4)
    return (
      <div className="news-photo-grid">
        {[
          ["monacensia", "The exterior of the Hildebrandhaus in Munich", null, updates[0]],
          ["tram", "An archival photograph of a Munich tram", "Archive photo", updates[1]],
          ["isar", "The Isar at Flaucher in Munich", null, null],
        ].map(([name, alt, label, item]) => (
          <article key={name}>
            <Photo name={name} assets={assets} alt={alt} label={label} />
            {item ? (
              <Card update={item} />
            ) : (
              <div className="update-copy">
                <p className="eyebrow">Ready-made plan · Sendling</p>
                <h3>Library, river, Moroccan dinner</h3>
                <p>Take the Flaucher detour when the weather suits.</p>
                <button className="action text" onClick={() => openPlan("sendling")}>
                  Open the plan <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            )}
          </article>
        ))}
        <article className="news-photo-text">
          <Sparkles size={26} aria-hidden="true" />
          <Card update={updates[2]} />
          <Card update={updates[3]} />
        </article>
      </div>
    );

  return (
    <div className="news-split neighborhood-edition">
      <div>
        <p className="eyebrow">Neighborhood edition</p>
        <h2>Spend an afternoon in Sendling</h2>
        <Photo name="isar" assets={assets} alt="The Isar at Flaucher in Munich" />
        <p>
          Start at the library in Halle E, walk by the river if the weather suits, then head for
          Moroccan dinner.
        </p>
        <button className="action primary" onClick={() => openPlan("sendling")}>
          Open the Sendling plan <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
      <aside className="news-rail">
        <MapPin size={26} aria-hidden="true" />
        <h2>Elsewhere in Munich</h2>
        {updates
          .filter((item) => item.category !== "Tech")
          .map((item) => (
            <Card key={item.id} update={item} />
          ))}
      </aside>
    </div>
  );
}

const extras = {
  home: [
    [
      "Start here",
      "Your first 30 days",
      "Go from arrival to registration, insurance and the other basics.",
      links.firstMonth,
    ],
    [
      "Get out this weekend",
      "Pick a ready-made plan",
      "Start with a neighborhood and an amount of time.",
      "plans",
    ],
  ],
  plans: [
    [
      "Free stop, meal extra",
      "An afternoon in Sendling",
      "Library, a walk by the Isar if the weather suits, and dinner.",
      "sendling",
    ],
    [
      "Weather fallback",
      "A film in Haidhausen",
      "Check the screening language and build dinner around showtime.",
      "haidhausen",
    ],
  ],
  map: [
    [
      "What to verify",
      "Find what a venue actually says",
      "Use the dated source for a place’s address, menu, or halal claim.",
      "map",
    ],
    [
      "From pin to plan",
      "Pair a library with dinner",
      "Open the Sendling plan and see each stop in order.",
      "sendling",
    ],
  ],
  community: [
    [
      "WhatsApp",
      "Suggest a small plan",
      "Offer a time, neighborhood and activity the group can respond to.",
      links.group,
    ],
    [
      "Something to do anyway",
      "Try an Atlas plan",
      "Send the itinerary to a friend or take it at your own pace.",
      "plans",
    ],
  ],
};

export function DesktopExtra({ screen, variant, go, openPlan }) {
  const options = extras[screen];
  if (!options || variant < 3) return null;
  const items = variant === 4 ? [...options].reverse() : options;
  return (
    <section
      className={"desktop-extra " + (variant === 4 ? "desktop-extra-split" : "")}
      aria-label="Featured paths"
    >
      {items.map(([label, title, description, target]) => (
        <article key={title}>
          <p className="eyebrow">{label}</p>
          <h2>{title}</h2>
          <p>{description}</p>
          {target.startsWith("https:") ? (
            <Out href={target}>Open {label === "WhatsApp" ? "WhatsApp" : "the guide"}</Out>
          ) : target === "map" ? (
            <a className="external" href="#map-1">
              Browse the map <ArrowDown size={16} aria-hidden="true" />
            </a>
          ) : (
            <button
              className="action text"
              onClick={() =>
                ["sendling", "haidhausen"].includes(target) ? openPlan(target) : go(target)
              }
            >
              Explore <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
        </article>
      ))}
    </section>
  );
}
