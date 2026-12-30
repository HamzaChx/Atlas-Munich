/* eslint-disable @next/next/no-img-element -- The standalone HTML embeds its images without a Next.js server. */
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Film,
  House,
  MapPin,
  MapPinned,
  MessageCircle,
  Monitor,
  Newspaper,
  Search,
  Share2,
  Smartphone,
  TrainFront,
  TreePine,
  Utensils,
  X,
} from "lucide-react";
import { eventExample, links, places, plans, screens, updates } from "./data.js";
import { DesktopExtra, ExtraEdition, NewsDesks, Photo } from "./editorial.jsx";

const assets = __ATLAS_IMAGES__;
const screenIcons = {
  home: House,
  weekly: Newspaper,
  plans: MapPinned,
  map: MapPin,
  community: MessageCircle,
};
const stopIcons = { book: BookOpen, tree: TreePine, food: Utensils, film: Film, train: TrainFront };

function Action({ children, href, onClick, kind = "primary", icon: Icon = ArrowRight }) {
  const content = (
    <>
      {children}
      {Icon && <Icon aria-hidden="true" size={17} />}
    </>
  );
  return href ? (
    <a className={`action ${kind}`} href={href} target="_blank" rel="noreferrer">
      {content}
    </a>
  ) : (
    <button className={`action ${kind}`} onClick={onClick}>
      {content}
    </button>
  );
}

function External({ href, children }) {
  return (
    <a className="external" href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

function Art({ name, className = "" }) {
  return <img className={`art ${className}`} src={assets[name]} alt="" />;
}

function Brand({ onClick }) {
  return (
    <button className="site-brand" onClick={onClick}>
      <img src={assets.logo} alt="" />
      <span>Atlas Munich</span>
    </button>
  );
}

function SiteHeader({ screen, go }) {
  return (
    <header className="site-header">
      <Brand onClick={() => go("home")} />
      <nav aria-label="Atlas Munich preview navigation">
        <a href={links.guides} target="_blank" rel="noreferrer">
          Guides
        </a>
        {["weekly", "plans", "map"].map((id) => (
          <button key={id} onClick={() => go(id)} aria-current={screen === id ? "page" : undefined}>
            {{ weekly: "This week", plans: "Plans", map: "Map" }[id]}
          </button>
        ))}
        <button
          className="nav-community"
          onClick={() => go("community")}
          aria-current={screen === "community" ? "page" : undefined}
        >
          Community
        </button>
      </nav>
    </header>
  );
}

function SectionTitle({ eyebrow, title, description, children }) {
  return (
    <div className="section-title">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="intro">{description}</p>}
      </div>
      {children}
    </div>
  );
}

function Tag({ children, tone = "neutral" }) {
  return <span className={`tag ${tone}`}>{children}</span>;
}

function Filters({ options, value, onChange, label }) {
  return (
    <div className="filters" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option} aria-pressed={option === value} onClick={() => onChange(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}

function PlanCard({ plan, open }) {
  return (
    <article className={`plan-card ${plan.colors}`}>
      <button className="plan-art" aria-label={`Open ${plan.name}`} onClick={() => open(plan.id)}>
        <Art name={plan.image} />
      </button>
      <div className="plan-copy">
        <p className="eyebrow">
          {plan.location} <span>·</span> {plan.time}
        </p>
        <h3>{plan.name}</h3>
        <p>{plan.budget}</p>
        <Action kind="text" onClick={() => open(plan.id)}>
          Open plan
        </Action>
      </div>
    </article>
  );
}

function Home({ variant, go, openPlan }) {
  if (variant === 1)
    return (
      <>
        <section className="home-feature">
          <div className="home-feature-image">
            <Art name="hero" />
          </div>
          <div className="home-feature-copy">
            <p className="eyebrow">Munich this week</p>
            <h1>What are you doing in Munich this week?</h1>
            <p className="intro">
              City updates, local tech, and a few plans worth sending to a friend.
            </p>
            <Action onClick={() => go("weekly")}>See this week’s picks</Action>
          </div>
        </section>
        <section className="arrival-strip">
          <BookOpen aria-hidden="true" size={28} />
          <div>
            <h2>Just moved here?</h2>
            <p>Work through the basics in your own time.</p>
          </div>
          <Action kind="light" href={links.firstMonth}>
            Your first 30 days
          </Action>
        </section>
        <section className="site-content compact">
          <h2>Pick a plan</h2>
          <div className="plan-grid">
            {plans.slice(0, 3).map((plan) => (
              <PlanCard key={plan.id} plan={plan} open={openPlan} />
            ))}
          </div>
        </section>
      </>
    );

  if (variant === 2)
    return (
      <>
        <section className="home-hero arrival-hero">
          <div className="home-copy">
            <p className="eyebrow">Moving to Munich</p>
            <h1>
              New in Munich?
              <br />
              So were we.
            </h1>
            <p className="intro">Guides, places and a community, from Moroccans who live here.</p>
            <Action href={links.firstMonth}>Your first 30 days</Action>
          </div>
          <div className="hero-art">
            <Art name="balcony" />
          </div>
        </section>
        <section className="site-content compact">
          <div className="section-row">
            <div>
              <p className="eyebrow">For people who live here</p>
              <h2>This week in Munich</h2>
            </div>
            <Action kind="text" onClick={() => go("weekly")}>
              See the edition
            </Action>
          </div>
          <div className="home-tiles">
            <button onClick={() => go("weekly")}>
              <Newspaper />
              <strong>What’s happening</strong>
              <span>City news, culture and tech</span>
              <ArrowUpRight />
            </button>
            <button onClick={() => openPlan("sendling")}>
              <MapPinned />
              <strong>An afternoon in Sendling</strong>
              <span>Library, river, Moroccan dinner</span>
              <ArrowUpRight />
            </button>
            <button onClick={() => go("community")}>
              <MessageCircle />
              <strong>Join the WhatsApp group</strong>
              <span>Meetups as they come together</span>
              <ArrowUpRight />
            </button>
          </div>
        </section>
      </>
    );

  return (
    <>
      <section className="home-hero">
        <div className="home-copy">
          <p className="eyebrow">A local guide to Munich</p>
          <h1>
            Find your feet.
            <br />
            <em>Find your Munich.</em>
          </h1>
          <p className="intro">
            Get through your first weeks, find something to do this weekend, or pick a place to meet
            a friend.
          </p>
          <div className="actions">
            <Action onClick={() => go("weekly")}>This week in Munich</Action>
            <Action kind="light" href={links.firstMonth} icon={ArrowUpRight}>
              Your first 30 days
            </Action>
          </div>
        </div>
        <div className="hero-art">
          <Art name="balcony" />
        </div>
      </section>
      <section className="site-content home-start">
        <div className="section-row">
          <div>
            <p className="eyebrow">Made for living here</p>
            <h2>Make a plan</h2>
          </div>
          <Action kind="text" onClick={() => go("plans")}>
            All ready-made plans
          </Action>
        </div>
        <div className="plan-grid">
          {plans.slice(0, 3).map((plan) => (
            <PlanCard key={plan.id} plan={plan} open={openPlan} />
          ))}
        </div>
      </section>
      <section className="arrival-strip">
        <MessageCircle aria-hidden="true" size={28} />
        <div>
          <h2>What’s the group doing?</h2>
          <p>Join Atlas Munich on WhatsApp for meetups as they come together.</p>
        </div>
        <Action kind="light" onClick={() => go("community")}>
          See the group
        </Action>
      </section>
    </>
  );
}

function UpdateCard({ update, featured = false, editorialPhoto = true }) {
  return (
    <article className={featured ? "update-card update-feature" : "update-card"}>
      {featured && (
        <div className="update-art">
          {editorialPhoto ? (
            <Photo
              name="monacensia"
              assets={assets}
              alt="The exterior of the Hildebrandhaus in Munich"
            />
          ) : (
            <Art name={update.art} />
          )}
        </div>
      )}
      <div className="update-copy">
        <p className="eyebrow">
          {update.category} <span>·</span> {update.kicker}
        </p>
        <h3>{update.title}</h3>
        <p>{update.summary}</p>
        <External href={update.href}>{update.source}</External>
      </div>
    </article>
  );
}

function Weekly({ variant, openPlan, desktop }) {
  const [category, setCategory] = useState("All");
  const visible = updates.filter((update) => category === "All" || update.category === category);
  return (
    <section className={`site-content edition edition-${variant}`}>
      <SectionTitle
        eyebrow="Sample edition · December 2026"
        title="This week in Munich"
        description="What’s changing, what’s happening, and where to go."
      />
      {variant >= 3 && (
        <ExtraEdition
          variant={variant}
          updates={updates}
          assets={assets}
          openPlan={openPlan}
          Card={UpdateCard}
        />
      )}
      {variant === 2 && (
        <div className="weekend-pick">
          <div>
            <p className="eyebrow">Pick an afternoon</p>
            <h2>Make a weekend plan</h2>
            <p>Choose an outing and send the stops to a friend.</p>
          </div>
          <div className="plan-grid">
            {plans.slice(0, 3).map((plan) => (
              <PlanCard key={plan.id} plan={plan} open={openPlan} />
            ))}
          </div>
        </div>
      )}
      {variant < 3 && (
        <>
          <Filters
            options={["All", "City life", "Culture", "Tech"]}
            value={category}
            onChange={setCategory}
            label="Filter stories"
          />
          {variant === 0 && category === "All" ? (
            <div className="edition-grid">
              <UpdateCard featured update={visible[0]} editorialPhoto={desktop} />
              <div className="edition-briefs">
                {visible.slice(1).map((update) => (
                  <UpdateCard key={update.id} update={update} />
                ))}
              </div>
            </div>
          ) : (
            <div className={variant === 1 ? "compact-feed" : "story-grid"}>
              {visible.map((update) => (
                <UpdateCard key={update.id} update={update} />
              ))}
            </div>
          )}
        </>
      )}
      {variant < 2 && (
        <div className="edition-plan">
          <div>
            <p className="eyebrow">Take this with you</p>
            <h2>Library, river, Moroccan dinner</h2>
            <p>Two to three hours in Sendling, with a riverside detour if the weather suits.</p>
          </div>
          <Action onClick={() => openPlan("sendling")}>Open the plan</Action>
        </div>
      )}
      {desktop && <NewsDesks />}
    </section>
  );
}

const parkShapes = [
  "M32 44 179 36 198 88 168 124 59 120Z",
  "M409 6 540 5 557 152 513 178 483 134 443 148 416 113Z",
  "M532 275 627 269 633 366 559 363 525 330Z",
  "M112 278 193 259 237 332 196 386 119 380Z",
  "M362 326 404 348 415 411 337 419 323 373Z",
];
const riverLine =
  "M441 -28 C392 52 481 88 462 144 S407 204 445 250 S471 297 418 340 S424 385 370 455";

function StreetCanvas({ route = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#eceadf";
    ctx.fillRect(0, 0, 640, 430);
    ctx.fillStyle = "#dbe6ca";
    for (const shape of parkShapes) ctx.fill(new Path2D(shape));
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = "#fffdf2";
    for (let column = -2; column < 20; column++) {
      ctx.beginPath();
      for (let y = -24; y < 470; y += 14) {
        const x = column * 39 + Math.sin(y / 78 + column * 0.6) * 13 + y * 0.41;
        if (y === -24) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    for (let row = -4; row < 17; row++) {
      ctx.beginPath();
      for (let x = -24; x < 685; x += 16) {
        const y = row * 32 + Math.sin(x / 92 + row * 0.4) * 11 - x * 0.24;
        if (x === -24) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#fcf8e9";
    for (const road of [
      "M40 435 179 297 207 215 214 108 293 -15",
      "M-10 191 160 193 318 215 420 203 700 170",
      "M4 82 174 145 236 191 366 249 568 332 657 360",
      "M-21 314 123 310 266 305 378 260 544 156 640 74",
    ]) {
      ctx.stroke(new Path2D(road));
    }
    ctx.strokeStyle = "#9ccbd4";
    ctx.lineWidth = 18;
    ctx.stroke(new Path2D(riverLine));
    ctx.strokeStyle = "#eef7f6";
    ctx.lineWidth = 4;
    ctx.stroke(new Path2D("M410 190 489 165 M404 289 491 278 M390 353 476 335"));
    if (route) {
      ctx.lineWidth = 4;
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = "#214fb8";
      ctx.stroke(new Path2D("M307 344 367 310 413 356 349 376"));
    }
  }, [route]);
  return <canvas ref={ref} width={640} height={430} aria-hidden="true" />;
}

function SchematicMap({ options = [], active, select, route = false }) {
  return (
    <div className="schematic">
      <StreetCanvas route={route} />
      <span className="map-label map-north">Schwabing</span>
      <span className="map-label map-center">Altstadt</span>
      <span className="map-label map-park">Englischer Garten</span>
      <span className="map-label map-river">Isar</span>
      {options.map((place) => (
        <button
          key={place.id}
          className={`pin ${place.id === active ? "active" : ""}`}
          onClick={() => select(place.id)}
          aria-label={place.name}
          aria-pressed={place.id === active}
          style={{ left: `${place.x}%`, top: `${place.y}%` }}
        >
          <MapPin size={19} aria-hidden="true" />
        </button>
      ))}
      {route &&
        [
          [48, 80],
          [64.5, 83],
          [54.5, 87.5],
        ].map(([x, y], i) => (
          <span className="pin route-pin" key={x} style={{ left: `${x}%`, top: `${y}%` }}>
            {i + 1}
          </span>
        ))}
      <span className="map-caption">Illustrative map</span>
    </div>
  );
}

function PlanDetails({ plan, share }) {
  return (
    <div className="plan-details">
      <div className="plan-detail-info">
        <p className="eyebrow">{plan.location}</p>
        <h2>{plan.name}</h2>
        <p>{plan.intro}</p>
        <div className="tags">
          <Tag>
            <Clock3 size={14} />
            {plan.time}
          </Tag>
          <Tag>{plan.budget}</Tag>
          <Tag>{plan.type}</Tag>
        </div>
        <ol className="stops">
          {plan.stops.map((stop) => {
            const Icon = stopIcons[stop.icon];
            return (
              <li key={stop.name}>
                <span className="stop-icon">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <h3>{stop.name}</h3>
                  <p>{stop.description}</p>
                  <External href={stop.href}>Visitor info</External>
                </div>
              </li>
            );
          })}
        </ol>
        <Action onClick={() => share(plan)} icon={Share2} kind="light">
          Copy plan to share
        </Action>
      </div>
      {plan.id === "sendling" ? (
        <SchematicMap route />
      ) : (
        <div className={`plan-detail-art ${plan.colors}`}>
          <Art name={plan.image} />
        </div>
      )}
    </div>
  );
}

function Plans({ variant, selected, openPlan, share, select }) {
  const [filter, setFilter] = useState("All");
  const plan = plans.find((item) => item.id === selected) ?? plans[0];
  const visible = plans.filter((item) => item.filters.includes(filter));
  return (
    <section className={`site-content plans-page plans-${variant}`}>
      <SectionTitle
        title="Plans for Munich"
        description="Pick an afternoon. The stops are already in order."
      />
      {variant === 1 ? (
        <>
          <Filters
            options={plans.map((item) => item.location)}
            value={plan.location}
            onChange={(option) => select(plans.find((item) => item.location === option).id)}
            label="Choose a route"
          />
          <PlanDetails plan={plan} share={share} />
        </>
      ) : (
        <>
          <Filters
            options={["All", "Under €10", "Indoor option"]}
            value={filter}
            onChange={setFilter}
            label="Filter ready-made plans"
          />
          {variant === 0 ? (
            <div className="plan-grid library-grid">
              {visible.map((item) => (
                <PlanCard key={item.id} plan={item} open={openPlan} />
              ))}
            </div>
          ) : (
            <div className="compare-plans">
              {visible.map((item) => (
                <article key={item.id}>
                  <div className={`compare-icon ${item.colors}`}>
                    <MapPinned size={23} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="eyebrow">{item.location}</p>
                    <h3>{item.name}</h3>
                    <p>{item.type}</p>
                  </div>
                  <div className="compare-meta">
                    <strong>{item.time}</strong>
                    <span>{item.budget}</span>
                  </div>
                  <Action kind="text" onClick={() => openPlan(item.id)}>
                    Open plan
                  </Action>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

function PlaceDetails({ place }) {
  return (
    <div className="place-details">
      <p className="eyebrow">
        {place.category} <span>·</span> {place.location}
      </p>
      <h3>{place.name}</h3>
      <p className="place-address">
        <MapPin size={15} aria-hidden="true" />
        {place.address}
      </p>
      <div className="evidence">
        <Tag tone="mint">
          <Check size={14} />
          {place.label}
        </Tag>
        <p>{place.detail}</p>
        <small>Source checked 30 December 2026</small>
      </div>
      <External href={place.href}>Open source</External>
    </div>
  );
}

function CityMap({ variant }) {
  const [filter, setFilter] = useState("All");
  const [area, setArea] = useState("Sendling");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(places[0].id);
  const visible = places.filter((place) => {
    const term = query.trim().toLowerCase();
    const text = `${place.name} ${place.location} ${place.terms}`.toLowerCase();
    return (
      (variant === 2 ? place.location === area : filter === "All" || place.category === filter) &&
      (!term || text.includes(term))
    );
  });
  const selected = visible.find((place) => place.id === active) ?? visible[0];
  return (
    <section className={`site-content map-page map-variant-${variant}`}>
      <SectionTitle
        title={variant === 2 ? "Places by neighborhood" : "City map"}
        description="Find a place, see what its source confirms, and save the link for later."
      />
      {variant < 2 && (
        <div className="map-tools">
          <div className="search">
            <Search size={18} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try lamb, pizza, or Sendling"
              aria-label="Search places"
            />
            {query && (
              <button
                className="icon-button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
              >
                <X size={17} />
              </button>
            )}
          </div>
          <Filters
            options={["All", "Restaurants", "Groceries", "Culture"]}
            value={filter}
            onChange={setFilter}
            label="Filter map places"
          />
        </div>
      )}
      {variant === 2 && (
        <Filters
          options={["Sendling", "Moosach", "Milbertshofen", "Schlachthofviertel", "Haidhausen"]}
          value={area}
          onChange={setArea}
          label="Choose a neighborhood"
        />
      )}
      {!selected ? (
        <div className="empty">
          <h2>No matches</h2>
          <p>Try a different search or place type.</p>
          <Action
            kind="light"
            onClick={() => {
              setQuery("");
              setFilter("All");
            }}
          >
            Reset filters
          </Action>
        </div>
      ) : variant === 0 ? (
        <div className="map-layout">
          <SchematicMap options={visible} active={selected.id} select={setActive} />
          <aside className="map-aside">
            <PlaceDetails place={selected} />
            <div className="map-links">
              {visible.map((place) => (
                <button
                  key={place.id}
                  aria-pressed={selected.id === place.id}
                  onClick={() => setActive(place.id)}
                >
                  {place.name}
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              ))}
            </div>
          </aside>
        </div>
      ) : (
        <div className={`place-list ${variant === 2 ? "place-collections" : ""}`}>
          {visible.map((place) => (
            <article key={place.id}>
              <PlaceDetails place={place} />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function Community({ variant, openPlan }) {
  const join = (
    <Action href={links.group} kind="green" icon={ArrowUpRight}>
      Join on WhatsApp
    </Action>
  );
  if (variant === 1)
    return (
      <section className="site-content community-page">
        <SectionTitle
          title="Community plans"
          description="A place for one-off meetups from the Atlas WhatsApp group."
        />
        <article className="event-card">
          <div className="event-picture">
            <Art name="balcony" />
          </div>
          <div className="event-copy">
            <Tag tone="sand">Example meetup</Tag>
            <p className="eyebrow">{eventExample.area} · Proposed weekend walk</p>
            <h2>{eventExample.title}</h2>
            <p>{eventExample.summary}</p>
            <div className="tags">
              <Tag>
                <MapPin size={14} />
                Sendling
              </Tag>
              <Tag>Free</Tag>
              <Tag>Come solo</Tag>
            </div>
            <div className="example-note">
              <CalendarDays size={18} aria-hidden="true" />A real listing would show the host’s
              confirmed time and RSVP link.
            </div>
            {join}
          </div>
        </article>
      </section>
    );
  if (variant === 2)
    return (
      <section className="site-content community-page">
        <SectionTitle
          title="The Atlas community"
          description="People in Munich sharing tips and making plans."
        />
        <div className="community-between">
          <MessageCircle size={34} aria-hidden="true" />
          <div>
            <h2>Between meetups</h2>
            <p>
              Try a self-guided plan this weekend, or join the group to hear what comes together
              next.
            </p>
          </div>
          {join}
        </div>
        <div className="plan-grid">
          {plans.slice(0, 3).map((plan) => (
            <PlanCard key={plan.id} plan={plan} open={openPlan} />
          ))}
        </div>
      </section>
    );
  return (
    <section className="site-content community-page">
      <SectionTitle
        title="The Atlas WhatsApp group"
        description="A group for Moroccan students, professionals, and friends living in Munich."
      />
      <div className="community-hero">
        <div className="community-image">
          <Art name="community" />
        </div>
        <div className="community-copy">
          <MessageCircle size={32} aria-hidden="true" />
          <h2>Hear about plans as they come together.</h2>
          <p>Ask a local question, find a meetup, or suggest something for the weekend.</p>
          <div className="join-actions">
            {join}
            <a
              className="qr"
              href={links.group}
              target="_blank"
              rel="noreferrer"
              aria-label="Open the WhatsApp invitation"
            >
              <img src={assets.qr} alt="" />
              <span>Scan to join</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function readPreview() {
  const [id, variant] = location.hash.slice(1).split("-");
  const screen = screens.find((item) => item.id === id);
  return {
    id: screen?.id ?? "home",
    variant:
      screen && /^[1-9]$/.test(variant) && Number(variant) <= screen.variants.length
        ? Number(variant) - 1
        : 0,
  };
}

function App() {
  const [preview, setPreview] = useState(readPreview);
  const [device, setDevice] = useState("desktop");
  const [selected, setSelected] = useState(plans[0].id);
  const [dialogPlan, setDialogPlan] = useState(null);
  const [notice, setNotice] = useState("");
  const [shareFallback, setShareFallback] = useState("");
  const dialog = useRef(null);
  const previous = useRef(null);
  const current = screens.find((screen) => screen.id === preview.id);

  useEffect(() => {
    const handleHash = () => setPreview(readPreview());
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    if (dialogPlan && !dialog.current.open) dialog.current.showModal();
  }, [dialogPlan]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3400);
    return () => window.clearTimeout(timer);
  }, [notice]);

  function choose(id, variant = 0) {
    setPreview({ id, variant });
    history.replaceState(null, "", `#${id}-${variant + 1}`);
  }

  function openPlan(id) {
    previous.current = document.activeElement;
    setSelected(id);
    setDialogPlan(plans.find((item) => item.id === id));
  }

  function closePlan() {
    setDialogPlan(null);
    setShareFallback("");
    previous.current?.focus();
  }

  async function share(plan) {
    const text = [
      plan.name,
      `${plan.location} · ${plan.time} · ${plan.budget}`,
      ...plan.stops.map((stop) => `${stop.name} — ${stop.href}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Plan copied. Ready to send.");
    } catch {
      setShareFallback(text);
    }
  }

  const variant = device === "phone" && preview.variant > 2 ? 0 : preview.variant;
  const baseVariant = variant > 2 ? 0 : variant;
  const pages = {
    home: <Home variant={baseVariant} go={choose} openPlan={openPlan} />,
    weekly: <Weekly variant={variant} openPlan={openPlan} desktop={device === "desktop"} />,
    plans: (
      <Plans
        variant={baseVariant}
        selected={selected}
        openPlan={openPlan}
        share={share}
        select={setSelected}
      />
    ),
    map: <CityMap variant={baseVariant} />,
    community: <Community variant={baseVariant} openPlan={openPlan} />,
  };

  return (
    <main className="workspace">
      <header className="workspace-header">
        <div className="workspace-brand">
          <img src={assets.logo} alt="" />
          <div>
            <span>Atlas Munich</span>
            <strong>Resident website drafts</strong>
          </div>
        </div>
        <div className="device-controls" role="group" aria-label="Preview width">
          <button aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}>
            <Monitor aria-hidden="true" size={17} />
            <span>Desktop</span>
          </button>
          <button aria-pressed={device === "phone"} onClick={() => setDevice("phone")}>
            <Smartphone aria-hidden="true" size={17} />
            <span>Phone</span>
          </button>
        </div>
      </header>
      <div className="workspace-controls">
        <nav className="concepts" aria-label="Website drafts">
          {screens.map((screen) => {
            const Icon = screenIcons[screen.id];
            return (
              <button
                key={screen.id}
                aria-current={preview.id === screen.id ? "page" : undefined}
                onClick={() => choose(screen.id)}
              >
                <Icon aria-hidden="true" size={18} />
                {screen.label}
              </button>
            );
          })}
        </nav>
        <div className="variant-line">
          <div className="variants" role="group" aria-label={`${current.label} alternatives`}>
            {current.variants.slice(0, device === "phone" ? 3 : undefined).map(([name], index) => (
              <button
                key={name}
                onClick={() => choose(preview.id, index)}
                aria-pressed={variant === index}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                {name}
              </button>
            ))}
          </div>
          <p>{current.variants[variant][1]}</p>
        </div>
      </div>
      <div className={`site-frame ${device === "phone" ? "phone-mode" : ""}`}>
        <SiteHeader screen={preview.id} go={choose} />
        <div key={`${preview.id}-${preview.variant}`} className="site-page">
          {device === "desktop" && (
            <DesktopExtra
              screen={preview.id}
              variant={preview.variant}
              go={choose}
              openPlan={openPlan}
            />
          )}
          {pages[preview.id]}
        </div>
        <footer className="site-footer">
          <Brand onClick={() => choose("home")} />
          <div>
            <button onClick={() => choose("weekly")}>This week</button>
            <button onClick={() => choose("plans")}>Plans</button>
            <a href={links.guides} target="_blank" rel="noreferrer">
              Guides
            </a>
          </div>
        </footer>
      </div>
      <div className="preview-footer">
        <span>Concept preview · English · Sample edition and meetup</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}>
          Back to drafts <ArrowDown size={15} aria-hidden="true" />
        </button>
      </div>
      <dialog ref={dialog} onClose={closePlan} aria-labelledby="plan-dialog-title">
        <div className="dialog-header">
          <h2 id="plan-dialog-title">Ready-made plan</h2>
          <button
            className="icon-button"
            onClick={() => dialog.current.close()}
            aria-label="Close plan"
          >
            <X size={22} />
          </button>
        </div>
        {dialogPlan && <PlanDetails plan={dialogPlan} share={share} />}
        {dialogPlan && shareFallback && (
          <label className="share-fallback">
            Copy this plan
            <textarea readOnly value={shareFallback} onFocus={(event) => event.target.select()} />
          </label>
        )}
        {dialogPlan && notice && (
          <p className="dialog-status" role="status">
            {notice}
          </p>
        )}
      </dialog>
      {!dialogPlan && shareFallback && (
        <aside className="copy-panel">
          <label className="share-fallback">
            Copy this plan
            <textarea readOnly value={shareFallback} onFocus={(event) => event.target.select()} />
          </label>
          <button
            className="icon-button"
            aria-label="Close copy panel"
            onClick={() => setShareFallback("")}
          >
            <X size={20} />
          </button>
        </aside>
      )}
      {!dialogPlan && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
