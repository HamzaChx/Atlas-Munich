/* eslint-disable @next/next/no-img-element -- The standalone HTML embeds its image files. */
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CloudRain,
  Clock3,
  Coffee,
  MapPin,
  Route,
  Sun,
  Ticket,
  Trees,
  Utensils,
} from "lucide-react";

const art = __ATLAS_COMPARISON_ART__;
const editions = [
  ["magazine", "Magazine feature"],
  ["quick", "Story / Quick plan"],
  ["scenes", "Three scenes"],
  ["occasion", "Choose by occasion"],
  ["route", "Story + route"],
  ["weather", "Weather swap"],
];
const route = [
  {
    title: "Meet at Halle E",
    name: "Gasteig HP8",
    label: "Start indoors",
    detail: "Pick a book, browse music, or meet your friend inside the former transformer hall.",
    icon: BookOpen,
    link: "https://www.muenchner-stadtbibliothek.de/stadtbibliothek-im-hp8",
  },
  {
    title: "Leave time for the river",
    name: "Flaucher by the Isar",
    label: "Optional detour",
    detail: "Take the riverside leg while there’s daylight. In rain, go straight to dinner.",
    icon: Trees,
    link: "https://www.muenchen.de/en/living/various-places/flaucher",
  },
  {
    title: "End at the table",
    name: "El Nador",
    label: "Dinner",
    detail: "Look at the Moroccan menu and book ahead if you’re going before a concert.",
    icon: Utensils,
    link: "https://elnadormunich.de/",
  },
];
const plans = [
  {
    tag: "Rainy afternoon",
    name: "Library, river, Moroccan dinner",
    meta: "Sendling · 2–3 hours",
    tip: "Skip the river and go straight to dinner.",
    image: "river",
  },
  {
    tag: "Sunday on a budget",
    name: "A Sunday with one room at a time",
    meta: "Maxvorstadt · About 2 hours",
    tip: "€1 Sunday admission at Pinakothek der Moderne.",
    image: "study",
  },
  {
    tag: "After work",
    name: "An evening that starts with the credits",
    meta: "Haidhausen · About 3 hours",
    tip: "Choose your screening first, then work dinner around it.",
    image: "map",
  },
];
const selected = editions.find(([id]) => id === location.hash.slice(1))?.[0] ?? "magazine";

function ArrowLink({ href, children }) {
  return (
    <a className="text-link" href={href}>
      {children} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

function Photo({ variant = "wide" }) {
  return (
    <figure className={"picture " + variant}>
      <img src={art.river} alt="The Isar and wooded riverbank at Flaucher" />
      <figcaption>
        Flaucher, Sendling ·{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Isar_am_Flaucher_Muenchen-6.jpg">
          Rufus46
        </a>{" "}
        · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · Display crop
      </figcaption>
    </figure>
  );
}

function StoryTitle({
  children = "Library, river, Moroccan dinner",
  note = "An afternoon in Sendling that starts in a library and ends over dinner.",
}) {
  return (
    <div className="story-title">
      <p className="eyebrow">
        <MapPin size={15} aria-hidden="true" /> Sendling
      </p>
      <h1>{children}</h1>
      <p className="deck">{note}</p>
    </div>
  );
}

function Facts() {
  return (
    <div className="facts">
      <span>
        <Clock3 size={17} aria-hidden="true" /> 2–3 hours
      </span>
      <span>
        <Ticket size={17} aria-hidden="true" /> Library free · dinner extra
      </span>
      <span>
        <CloudRain size={17} aria-hidden="true" /> Indoor fallback
      </span>
    </div>
  );
}

function StoryCopy() {
  return (
    <div className="story-copy">
      <p>
        Start in Halle E, the former transformer hall where part of the Munich city library now
        lives. It’s a forgiving place to meet: whoever arrives first can find a book or have a look
        at the music collection.
      </p>
      <p>
        If there’s daylight, make for the river at Flaucher. Give yourself permission to skip it.
        The afternoon holds together just as well when the weather sends you directly to El Nador
        for a Moroccan dinner.
      </p>
      <p>
        Heading to an HP8 concert after dinner? Look at the restaurant’s reservation advice before
        you leave.
      </p>
    </div>
  );
}

function Stops({ items = route, compact = false }) {
  return (
    <ol className={"stops " + (compact ? "compact" : "")}>
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <li key={item.name}>
            <span className="stop-index">{index + 1}</span>
            <div>
              <p className="eyebrow">{item.label}</p>
              <h3>{item.name}</h3>
              {!compact && <p>{item.detail}</p>}
            </div>
            {compact ? (
              <Icon size={20} aria-hidden="true" />
            ) : (
              <ArrowLink href={item.link}>Visitor info</ArrowLink>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function Magazine() {
  return (
    <article className="magazine content">
      <div className="magazine-head">
        <StoryTitle />
        <Facts />
      </div>
      <Photo />
      <div className="magazine-copy">
        <StoryCopy />
        <aside className="aside-note">
          <Coffee size={23} aria-hidden="true" />
          <h3>Before you head out</h3>
          <p>
            Meet inside Halle E. If you have tickets for a concert, check El Nador’s booking
            guidance.
          </p>
          <ArrowLink href={route[2].link}>Menu and reservations</ArrowLink>
        </aside>
      </div>
    </article>
  );
}

function QuickPlan() {
  const [view, setView] = useState("quick");
  return (
    <article className="content quick-layout">
      <div className="quick-head">
        <div>
          <StoryTitle note="Meet at the library. Take the river if there’s daylight. Finish over Moroccan dinner." />
          <Facts />
        </div>
        <Photo variant="portrait" />
      </div>
      <div className="view-switch" role="group" aria-label="Choose reading view">
        <button aria-pressed={view === "story"} onClick={() => setView("story")}>
          <BookOpen size={18} aria-hidden="true" /> Read the story
        </button>
        <button aria-pressed={view === "quick"} onClick={() => setView("quick")}>
          <Route size={18} aria-hidden="true" /> Quick plan
        </button>
      </div>
      {view === "quick" ? (
        <div className="quick-body">
          <div>
            <h2>Three stops, one afternoon</h2>
            <Stops />
          </div>
          <aside className="aside-note">
            <h3>Where to meet</h3>
            <p>Inside Halle E at Gasteig HP8. The riverside leg is optional.</p>
            <ArrowLink href={route[0].link}>Library and directions</ArrowLink>
          </aside>
        </div>
      ) : (
        <StoryCopy />
      )}
    </article>
  );
}

function Scenes() {
  return (
    <article className="content scenes">
      <StoryTitle
        children="An afternoon that ends over dinner"
        note="Three short scenes from the library to the river and the table."
      />
      <div className="scene-layout">
        <div className="scene-rail">
          {route.map((item, index) => (
            <section id={"scene-" + (index + 1)} key={item.label} className="scene">
              <p className="scene-number" aria-hidden="true">
                0{index + 1}
              </p>
              <div>
                <p className="eyebrow">{item.label}</p>
                <h2>{item.title}</h2>
                <p>{item.detail}</p>
                <ArrowLink href={item.link}>{item.name}</ArrowLink>
              </div>
            </section>
          ))}
        </div>
        <aside className="scene-aside">
          <Photo variant="portrait" />
          <div className="scene-links">
            <h3>In this story</h3>
            {route.map((item, index) => (
              <a href={"#scene-" + (index + 1)} key={item.name}>
                {item.name}
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}

function Occasion() {
  const [occasion, setOccasion] = useState("All plans");
  const filters = ["All plans", ...plans.map((plan) => plan.tag)];
  const visible = occasion === "All plans" ? plans : plans.filter((plan) => plan.tag === occasion);
  return (
    <section className="content occasion">
      <h1>What kind of afternoon?</h1>
      <p className="deck">Pick a plan that fits the day you have.</p>
      <div className="filters" role="group" aria-label="Filter by occasion">
        {filters.map((filter) => (
          <button
            key={filter}
            aria-pressed={occasion === filter}
            onClick={() => setOccasion(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="occasion-list">
        {visible.map((plan) => (
          <article key={plan.name} className="occasion-row">
            {plan.image === "river" ? (
              <Photo variant="row" />
            ) : (
              <div className={"row-tile " + plan.image}>
                <img src={art[plan.image]} alt="" />
              </div>
            )}
            <div>
              <p className="eyebrow">{plan.tag}</p>
              <h2>{plan.name}</h2>
              <p>{plan.meta}</p>
              <p>{plan.tip}</p>
            </div>
            <a
              className="text-link"
              href={
                "http://localhost:3107/plans#" +
                { river: "sendling", study: "sunday-art", map: "haidhausen" }[plan.image]
              }
            >
              Read plan <ArrowRight size={18} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function StoryAndRoute() {
  return (
    <article className="content route-layout">
      <div className="route-reading">
        <StoryTitle />
        <Photo />
        <StoryCopy />
      </div>
      <aside className="route-panel">
        <p className="eyebrow">
          <Route size={16} aria-hidden="true" /> Your route
        </p>
        <h2>Start at Halle E</h2>
        <p className="route-meta">2–3 hours · River detour optional</p>
        <Stops compact />
        <a
          className="button"
          href="http://localhost:3107/map?q=Stadtbibliothek%20im%20Gasteig%20HP8"
        >
          Find the first stop <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <p className="map-handoff">Opens the existing Atlas Map.</p>
      </aside>
    </article>
  );
}

function Weather() {
  const [rain, setRain] = useState(true);
  return (
    <article className="content weather">
      <StoryTitle note="Two ways to spend the same afternoon. Dinner stays on the plan." />
      <div className="weather-grid">
        <Photo variant="portrait" />
        <div className="weather-copy">
          <div className="weather-switch" role="group" aria-label="Weather options">
            <button aria-pressed={!rain} onClick={() => setRain(false)}>
              <Sun size={20} aria-hidden="true" /> Dry
            </button>
            <button aria-pressed={rain} onClick={() => setRain(true)}>
              <CloudRain size={20} aria-hidden="true" /> Raining
            </button>
          </div>
          <h2>{rain ? "Keep the afternoon indoors" : "Take the river detour"}</h2>
          <p>
            {rain
              ? "Spend a little longer in the library, then go straight to El Nador. The river can wait for another day."
              : "After the library, give yourself daylight for a trip to Flaucher before sitting down for dinner."}
          </p>
          <Stops items={rain ? [route[0], route[2]] : route} compact />
        </div>
      </div>
    </article>
  );
}

const Views = {
  magazine: Magazine,
  quick: QuickPlan,
  scenes: Scenes,
  occasion: Occasion,
  route: StoryAndRoute,
  weather: Weather,
};

function App() {
  const [view, setView] = useState(selected);
  const View = Views[view];
  return (
    <main className="workspace">
      <header className="workspace-top">
        <a href="http://localhost:3107/en" className="brand">
          <img src={art.logo} alt="" />
          <span>Atlas Munich</span>
        </a>
        <span>Desktop design preview</span>
      </header>
      <nav className="editions" aria-label="Compare plan designs">
        {editions.map(([id, name], index) => (
          <button
            key={id}
            aria-pressed={view === id}
            onClick={() => {
              setView(id);
              history.replaceState(null, "", "#" + id);
            }}
          >
            <span>{index + 1}</span>
            {name}
          </button>
        ))}
      </nav>
      <div className="preview" key={view}>
        <div className="breadcrumb">
          Plans <span aria-hidden="true">/</span>{" "}
          {view === "occasion" ? "Browse by occasion" : "Sendling"}
        </div>
        <View />
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
