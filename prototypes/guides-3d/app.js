import { guides } from "../../src/data/guides.ts";
import { categories } from "../../messages/en.json";
import { startScene } from "../../src/components/guides/neighborhood/scene.js";

const icons = __ATLAS_ICONS__;
const site = "https://atlasmunich.de/guides";
const catalog = [
  {
    key: "rent-housing",
    building: "The Shared Flat",
    color: "#8f4735",
    tint: "#f7e5d7",
    icon: "house",
    station: "Entryway noticeboard",
    hint: "Check the notice by the keys",
    collection: "House notes",
    theme: "flat",
    position: [-9.7, 2.67],
    marker: 4.83,
    objects: {
      "find-apartment-munich": {
        label: "Finding a flat",
        name: "Rental notice",
        icon: "key-round",
      },
    },
  },
  {
    key: "kvr-residence",
    building: "The Town Hall",
    color: "#5b4e83",
    tint: "#eee8fa",
    icon: "landmark",
    station: "Records wall",
    hint: "Choose a records bay",
    collection: "Public records",
    theme: "civic",
    position: [0.1, -6.73],
    marker: 6.76,
    objects: {
      "first-30-days-munich": {
        label: "First 30 days",
        name: "Welcome envelope",
        icon: "mail-open",
      },
      "anmeldung-city-registration": {
        label: "Anmeldung",
        name: "Registration forms",
        icon: "files",
      },
      "residence-permit-students": {
        label: "Residence permit",
        name: "Permit booklet",
        icon: "book-open",
      },
      "change-or-leave-studies": {
        label: "Changing studies",
        name: "Records binders",
        icon: "archive",
      },
    },
  },
  {
    key: "health-insurance",
    building: "The Health Centre",
    color: "#2b6b57",
    tint: "#e1eee3",
    icon: "heart-pulse",
    station: "Waiting-room leaflets",
    hint: "Pick a leaflet from the rack",
    collection: "Patient information",
    theme: "clinic",
    position: [8.8, -5.75],
    marker: 3.18,
    objects: {
      "student-health-insurance": {
        label: "Health insurance",
        name: "Patient leaflet",
        icon: "heart-pulse",
      },
    },
  },
  {
    key: "university-life",
    building: "The University",
    color: "#76551d",
    tint: "#f5ebce",
    icon: "graduation-cap",
    station: "Semester planner",
    hint: "Open the chalkboard planner",
    collection: "Student handbook",
    theme: "lecture",
    position: [-8.8, -6.4],
    marker: 4.38,
    objects: {
      "student-life-munich": {
        label: "Student life",
        name: "Chalkboard planner",
        icon: "calendar-days",
      },
    },
  },
  {
    key: "career",
    building: "The Job Centre",
    color: "#395782",
    tint: "#e6edf9",
    icon: "briefcase-business",
    station: "Workshop directory",
    hint: "Choose an item in the workshop",
    collection: "Career resources",
    theme: "loft",
    position: [8.7, 2.3],
    marker: 4.7,
    objects: {
      "find-werkstudent-job": { label: "Student jobs", name: "Job listings board", icon: "pin" },
      "stay-after-graduation": {
        label: "After graduation",
        name: "Portfolio case",
        icon: "briefcase-business",
      },
      "first-tax-return": { label: "Tax return", name: "Filing cabinet", icon: "archive" },
    },
  },
  {
    key: "useful-apps",
    building: "The Corner Shop",
    color: "#466834",
    tint: "#e9efd9",
    icon: "store",
    station: "Market wayfinding",
    hint: "Try the letterbox or ticket machine",
    collection: "Pocket guides",
    theme: "market",
    position: [0.18, 3.83],
    marker: 2.64,
    objects: {
      "letters-contracts-scams": { label: "Letters & contracts", name: "Letterbox", icon: "mail" },
      "essential-apps-munich": { label: "Essential apps", name: "Ticket machine", icon: "ticket" },
    },
  },
];

const districts = catalog.map((district) => ({
  ...district,
  ...categories[district.key],
  guides: guides.filter((guide) => guide.categoryKey === district.key),
}));
const guideIndex = districts.flatMap((district, districtIndex) =>
  district.guides.map((guide, index) => ({ guide, district, districtIndex, index }))
);

const routeStops = [
  [
    "find-apartment-munich",
    "Find a place to live",
    "Ask whether you can register at the address before you commit to a room.",
    ["cover-letter", "job-or-enrolment"],
  ],
  [
    "student-health-insurance",
    "Arrange health insurance",
    "Choose your cover and ask your insurer to send the notice to your university.",
    ["passport", "admission", "address"],
  ],
  [
    "anmeldung-city-registration",
    "Register your address",
    "Book a Bürgerbüro appointment. Ask for the move-in confirmation when you get the keys.",
    ["valid-id", "wohnungsgeberbestaetigung"],
  ],
  [
    "essential-apps-munich",
    "Set up banking and a SIM",
    "Set up a phone number and a bank account for forms, rent and bills.",
    ["passport", "registration"],
  ],
  [
    "student-life-munich",
    "Finish your enrolment",
    "Check your admission letter, confirm the insurance notice and pay the semester fee.",
    ["admission", "certificates", "fee"],
  ],
  [
    "residence-permit-students",
    "Prepare your residence permit",
    "If you need a residence permit, use the guide to check when to apply and what to submit.",
    ["passport", "admission", "health-insurance"],
  ],
  [
    "letters-contracts-scams",
    "Check your post",
    "Keep official letters with their envelopes so you can check dates and follow up.",
    ["letters", "contracts"],
  ],
].flatMap(([slug, title, action, documents]) => {
  const match = guideIndex.find(({ guide }) => guide.slug === slug);
  return match ? [{ title, action, documents, ...match }] : [];
});
const stopsByDistrict = districts.map((_, districtIndex) =>
  routeStops.flatMap((stop, index) => (stop.districtIndex === districtIndex ? [index] : []))
);

const host = document.querySelector("#canvas-host");
const stage = host.closest(".stage");
const backToTown = document.querySelector("#back-to-town");
const panel = document.querySelector("#panel");
const cabinet = document.querySelector(".guide-panel");
const sign = document.querySelector("#directory-sign");
const pins = document.querySelector("#pins");
const query = document.querySelector("#search");
const searchStatus = document.querySelector("#search-status");
const mapMode = document.querySelector("#map-mode");
const listMode = document.querySelector("#list-mode");
const routeMode = document.querySelector("#route-mode");
const modeButtons = { map: mapMode, list: listMode, route: routeMode };
const place = document.querySelector("#place-name");
const hint = document.querySelector("#map-hint");
const narrow = window.matchMedia("(max-width: 840px)");
const compact = window.matchMedia("(max-width: 540px)");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
let mode = "map";
let selected = null;
let documentIndex = null;
let routeStop = null;
let linkedObject;
let camera;
let webglAvailable = true;

function icon(name) {
  return icons[name] ?? "";
}

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char]
  );
}

function palette(district) {
  return `--topic:${district.color};--tint:${district.tint}`;
}

function plannedObject() {
  const stop = routeStops[routeStop];
  return mode === "route" && stop?.districtIndex === selected ? stop.index : undefined;
}

function topicIcon(district, name = district.icon) {
  return `<span class="topic-icon" style="${palette(district)}">${icon(name)}</span>`;
}

function directoryRow({ title, detail, action, index, district, symbol }) {
  return `<button class="directory-button" type="button" data-action="${action}" data-index="${index}" style="${palette(district)}">
    ${topicIcon(district, symbol)}
    <span class="directory-copy"><strong>${escapeHTML(title)}</strong><small>${escapeHTML(detail)}</small></span>
    ${icon("chevron-right")}
  </button>`;
}

function sectionHeader(title, subtitle, label, symbol) {
  return `<div class="panel-heading">
    ${label ? `<div class="panel-kicker">${symbol ? icon(symbol) : ""}${escapeHTML(label)}</div>` : ""}
    <h2 tabindex="-1">${escapeHTML(title)}</h2>
    ${subtitle ? `<p>${escapeHTML(subtitle)}</p>` : ""}
  </div>`;
}

function backButton(label, action) {
  return `<button type="button" class="back" data-action="${action}">${icon("chevron-left")}${escapeHTML(label)}</button>`;
}

function setMode(next) {
  if (next === "map" && !webglAvailable) return;
  mode = next;
  for (const [name, button] of Object.entries(modeButtons)) {
    button.setAttribute("aria-pressed", String(mode === name));
  }
  openMap(false);
}

function openMap(focus = true) {
  selected = null;
  documentIndex = null;
  routeStop = null;
  query.value = "";
  updateScene();
  renderPanel(focus);
}

function openRouteStop(index) {
  const stop = routeStops[index];
  if (!stop) return;
  routeStop = index;
  selected = stop.districtIndex;
  documentIndex = null;
  query.value = "";
  updateScene();
  renderPanel(true);
}

function openRoom(index, focus = true) {
  if (mode !== "map" && webglAvailable) setMode("map");
  selected = index;
  documentIndex = null;
  query.value = "";
  updateScene();
  const focusScene = focus && narrow.matches && webglAvailable;
  renderPanel(focus && !focusScene);
  if (focusScene) {
    stage.focus({ preventScroll: true });
    stage.scrollIntoView({ behavior: reduced.matches ? "instant" : "smooth", block: "nearest" });
  }
}

function openGuide(districtIndex, index) {
  selected = districtIndex;
  documentIndex = index;
  query.value = "";
  updateScene();
  renderPanel(true);
  camera?.respond(index);
}

function updateScene() {
  const district = districts[selected];
  backToTown.hidden = !district;
  linkedObject = undefined;
  if (district) {
    place.textContent = district.building.toUpperCase();
    hint.innerHTML = `${icon(district.icon)} ${escapeHTML(district.hint)}`;
    pins.innerHTML = district.guides
      .map((guide, index) => {
        const object = district.objects[guide.slug];
        return `<button type="button" class="pin file-pin" data-index="${index}" ${index === plannedObject() ? "data-route-target" : ""} aria-pressed="${index === documentIndex}" style="${palette(district)}" aria-label="${escapeHTML(guide.title)}" hidden>${topicIcon(district, object?.icon ?? "file-text")}${escapeHTML(object?.label ?? guide.title)}</button>`;
      })
      .join("");
  } else {
    place.textContent = "MUNICH, DE";
    hint.innerHTML =
      mode === "route"
        ? `${icon("route")} Pick a numbered stop`
        : `${icon("move")} Drag to orbit <span class="hint-divider"></span> Pick a building to enter`;
    pins.innerHTML = districts
      .map((entry, index) => {
        const numbers = stopsByDistrict[index].map((stop) => stop + 1);
        const onRoute = mode === "route" && numbers.length > 0;
        const badge = onRoute
          ? `<span class="pin-route-number">${numbers.join("·")}</span>`
          : topicIcon(entry);
        return `<button type="button" class="pin${mode === "route" && !onRoute ? " pin-off-route" : ""}" data-index="${index}" style="${palette(entry)}" aria-label="${escapeHTML(entry.title)}: ${escapeHTML(entry.building)}${onRoute ? `, route ${numbers.length === 1 ? "stop" : "stops"} ${numbers.join(" and ")}` : ""}" hidden>${badge}${escapeHTML(entry.title)}</button>`;
      })
      .join("");
  }
  camera?.setDistrict(selected);
}

function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

function findGuides(search) {
  const words = normalize(search.trim()).split(/\s+/).filter(Boolean);
  return guideIndex.filter(({ guide, district }) => {
    const index = normalize(
      [
        guide.title,
        guide.slug,
        guide.summary,
        district.title,
        district.building,
        ...guide.sections.map((section) => section.title),
        ...(guide.dossier?.documents ?? []).map((document) => document.label),
      ].join(" ")
    );
    return words.every((word) => index.includes(word));
  });
}

function roomContent(district) {
  const rows = district.guides.map((guide, index) => {
    const object = district.objects[guide.slug];
    return directoryRow({
      title: guide.title,
      detail: [object?.name, `${guide.readingTime} min`].filter(Boolean).join(" · "),
      district,
      symbol: object?.icon ?? "file-text",
      action: "guide",
      index,
    });
  });
  return `${backButton(webglAvailable ? "Neighborhood" : "All guides", "map")}
    <div class="room-heading">
      ${sectionHeader(district.building, null, district.title, district.icon)}
    </div>
    <h3 class="shelf-label">${escapeHTML(district.collection)}</h3>
    <div class="directory room-shelf">${rows.join("")}</div>`;
}

function guideContent(district, guide) {
  const object = district.objects[guide.slug];
  const documents = guide.dossier?.documents ?? [];
  const docItems = documents.map(
    ({ label, optional }) =>
      `<li>${icon("file-text")}<span>${escapeHTML(label)}${optional ? " <small>(if applicable)</small>" : ""}</span></li>`
  );
  const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" }).format(
    new Date(guide.lastVerified)
  );
  const links = guide.sections.map(
    (section) =>
      `<li><a href="${site}/${guide.slug}#${section.id}">${icon("arrow-up-right")}${escapeHTML(section.title)}</a></li>`
  );
  return `${backButton(mode === "route" ? (routeStop === null ? "All stops" : "Route stop") : mode === "list" ? "All guides" : district.building, "room")}
    <div class="room-heading open-file">
      ${sectionHeader(guide.title, guide.summary, object?.name ?? "Guide", object?.icon ?? "file-text")}
      <p class="guide-meta">${guide.readingTime} min read · Checked ${date}</p>
      <a class="read-link" href="${site}/${guide.slug}">Read full guide ${icon("arrow-up-right")}</a>
    </div>
    ${docItems.length ? `<section class="file-checklist"><h3>Documents to prepare</h3><ul class="document-list">${docItems.join("")}</ul></section>` : ""}
    <h3>Inside this guide</h3>
    <ul class="section-links">${links.join("")}</ul>
    ${guide.primarySource ? `<a class="source-link" href="${escapeHTML(guide.primarySource.url)}">Official source ${icon("arrow-up-right")}</a>` : ""}`;
}

function routeContent() {
  const stop = routeStops[routeStop];
  if (!stop) {
    const rows = routeStops.map(
      (entry, index) =>
        `<li><button type="button" class="directory-button route-option" data-action="route-stop" data-index="${index}" style="${palette(entry.district)}">
        <span class="stop-number">${index + 1}</span>
        <span class="directory-copy"><strong>${escapeHTML(entry.title)}</strong><small>${escapeHTML(entry.district.building)}</small></span>
        ${icon("chevron-right")}
      </button></li>`
    );
    return `${sectionHeader("First 30 days", "Follow the stops that apply to you. You can start anywhere.", null)}
      <ol class="route-stops">${rows.join("")}</ol>
      <a class="source-link" href="${site}/first-30-days-munich">Read the arrival guide ${icon("arrow-up-right")}</a>`;
  }

  const items = stop.documents
    .map((id) => stop.guide.dossier?.documents.find((document) => document.id === id))
    .filter(Boolean)
    .map(
      ({ label, optional }) =>
        `<li>${icon("file-text")}<span>${escapeHTML(label)}${optional ? " <small>(if applicable)</small>" : ""}</span></li>`
    );
  const guideObject = stop.district.objects[stop.guide.slug];
  const nextStop = routeStops[routeStop + 1];
  return `${backButton("All stops", "route-overview")}
    <div class="room-heading">
      ${sectionHeader(stop.title, stop.action, `Stop ${routeStop + 1} of ${routeStops.length} · ${stop.district.building}`, stop.district.icon)}
    </div>
    ${items.length ? `<section class="file-checklist route-checklist"><h3>What to prepare</h3><ul class="document-list">${items.join("")}</ul></section>` : ""}
    <div class="directory room-shelf route-guide">
      ${directoryRow({
        title: stop.guide.title,
        detail: guideObject?.name ?? "Open guide",
        district: stop.district,
        symbol: guideObject?.icon ?? "file-text",
        action: "guide",
        index: stop.index,
      })}
    </div>
    <div class="route-paging">
      ${routeStop > 0 ? `<button type="button" data-action="route-stop" data-index="${routeStop - 1}">Previous stop</button>` : ""}
      ${
        nextStop
          ? `<button type="button" data-action="route-stop" data-index="${routeStop + 1}">Next stop ${icon("chevron-right")}</button>`
          : `<button type="button" data-action="route-overview">All stops ${icon("list")}</button>`
      }
    </div>`;
}

function searchContent(search) {
  const matches = findGuides(search);
  searchStatus.textContent = search ? `${matches.length} matching guides` : "";
  const title = search ? (matches.length ? "Search results" : "No matching guides") : "All guides";
  const subtitle = matches.length ? null : "Try a topic or a document name.";
  const count = `${matches.length} ${matches.length === 1 ? "GUIDE" : "GUIDES"}`;
  const rows = matches.map((entry) =>
    directoryRow({
      title: entry.guide.title,
      detail: `${entry.district.title} · ${entry.guide.readingTime} min`,
      district: entry.district,
      action: "result",
      index: guideIndex.indexOf(entry),
    })
  );
  return `${sectionHeader(title, subtitle, count)}<div class="directory">${rows.join("")}</div>`;
}

function renderPanel(focus = false) {
  const search = query.value.trim();
  if (!search) searchStatus.textContent = "";
  const district = districts[selected];
  const active = search ? null : district;
  cabinet.dataset.setting = active?.theme ?? "street";
  cabinet.style.setProperty("--topic", active?.color ?? "#2f6154");
  cabinet.style.setProperty("--tint", active?.tint ?? "#e5ebe0");
  sign.textContent =
    active?.station ?? (mode === "route" ? "Arrival route" : "Neighborhood directory");
  if (search || (!district && mode === "list")) {
    panel.innerHTML = searchContent(search);
  } else if (district && documentIndex !== null) {
    panel.innerHTML = guideContent(district, district.guides[documentIndex]);
  } else if (mode === "route") {
    panel.innerHTML = routeContent();
  } else if (district) {
    panel.innerHTML = roomContent(district);
  } else {
    const rows = districts.map((entry, index) =>
      directoryRow({
        title: entry.title,
        detail: entry.building,
        district: entry,
        action: "district",
        index,
      })
    );
    panel.innerHTML = `${sectionHeader("Where to?", "Choose a stop on the map or the directory.", null)}<div class="directory street-directory">${rows.join("")}</div>`;
  }
  panel.scrollTop = 0;
  reflectObject();
  if (focus) {
    const heading = panel.querySelector("h2");
    heading.focus({ preventScroll: true });
    if (narrow.matches)
      heading.scrollIntoView({
        behavior: reduced.matches ? "instant" : "smooth",
        block: "nearest",
      });
  }
}

function unavailable() {
  webglAvailable = false;
  camera = undefined;
  stage.classList.add("no-webgl");
  mapMode.disabled = true;
  mapMode.title = "3D map requires WebGL";
  setMode("list");
}

for (const element of document.querySelectorAll("[data-icon]")) {
  element.innerHTML = icon(element.dataset.icon);
}

document.querySelector("#rotate").addEventListener("click", () => camera?.rotate());
document.querySelector("#zoom-in").addEventListener("click", () => camera?.zoom(1));
document.querySelector("#zoom-out").addEventListener("click", () => camera?.zoom(-1));
document.querySelector("#reset").addEventListener("click", () => camera?.reset());
backToTown.addEventListener("click", () => {
  if (mode === "list") setMode("map");
  else openMap(false);
  stage.focus({ preventScroll: true });
});
mapMode.addEventListener("click", () => setMode("map"));
listMode.addEventListener("click", () => setMode("list"));
routeMode.addEventListener("click", () => setMode("route"));
query.addEventListener("input", () => renderPanel());
query.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && query.value) {
    query.value = "";
    renderPanel();
  }
  if (event.key === "Enter" && query.value.trim()) panel.querySelector("button")?.focus();
});
panel.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const index = Number(button.dataset.index);
  switch (button.dataset.action) {
    case "district":
      openRoom(index);
      break;
    case "guide":
      openGuide(selected, index);
      break;
    case "map":
    case "route-overview":
      openMap();
      break;
    case "route-stop":
      openRouteStop(index);
      break;
    case "room":
      if (mode === "list" || (mode === "route" && routeStop === null)) openMap();
      else if (mode === "route") openRouteStop(routeStop);
      else openRoom(selected);
      break;
    case "result": {
      const match = guideIndex[index];
      openGuide(match.districtIndex, match.index);
      break;
    }
  }
});

function select(index) {
  if (selected !== null) openGuide(selected, index);
  else if (mode === "route" && stopsByDistrict[index].length)
    openRouteStop(stopsByDistrict[index][0]);
  else openRoom(index);
}

pins.addEventListener("click", (event) => {
  const button = event.target.closest(".pin");
  if (button) select(Number(button.dataset.index));
});

function objectIndex(element) {
  const button = element?.closest?.(".file-pin, [data-action='guide']");
  return button ? Number(button.dataset.index) : undefined;
}

function reflectObject(index = objectIndex(document.activeElement)) {
  const link = selected === null ? undefined : index;
  linkedObject = link;
  for (const element of [
    ...pins.querySelectorAll(".file-pin"),
    ...panel.querySelectorAll("[data-action='guide']"),
  ]) {
    const matches = link !== undefined && Number(element.dataset.index) === link;
    element.toggleAttribute("data-linked", matches);
  }
  camera?.highlight(link ?? documentIndex ?? plannedObject());
}

function bindObjectFeedback(container) {
  container.addEventListener("pointerover", (event) => {
    if (event.pointerType === "mouse") reflectObject(objectIndex(event.target));
  });
  container.addEventListener("pointerout", (event) => {
    if (event.pointerType === "mouse")
      reflectObject(objectIndex(event.relatedTarget) ?? objectIndex(document.activeElement));
  });
  container.addEventListener("focusin", (event) => reflectObject(objectIndex(event.target)));
  container.addEventListener("focusout", (event) =>
    reflectObject(objectIndex(event.relatedTarget))
  );
}

const pinOffsets = [0, -26, 26, -54, 54, -82, 82, -111, 111]
  .flatMap((x) => [0, -23, 23, -47, 47, -71, 71, -96, 96, -123, 123].map((y) => [x, y]))
  .sort(([ax, ay], [bx, by]) => Math.hypot(ax, ay) - Math.hypot(bx, by));

function layoutPins(points) {
  const width = host.clientWidth;
  const height = host.clientHeight;
  const placed = [];
  const visible = Array.from(pins.children)
    .filter((pin, index) => {
      const point = points[index];
      pin.hidden =
        !point || point.x < -24 || point.x > width + 24 || point.y < -15 || point.y > height + 38;
      return !pin.hidden;
    })
    .map((pin) => ({
      pin,
      point: points[Number(pin.dataset.index)],
      halfWidth: pin.offsetWidth / 2,
      pinHeight: pin.offsetHeight,
    }));
  if (compact.matches) visible.sort((a, b) => b.halfWidth - a.halfWidth);
  for (const { pin, point, halfWidth, pinHeight } of visible) {
    let x = point.x;
    let y = point.y;
    if (compact.matches) {
      for (const [dx, dy] of pinOffsets) {
        const candidateX = Math.max(halfWidth + 6, Math.min(width - halfWidth - 6, point.x + dx));
        const candidateY = Math.max(pinHeight + 48, Math.min(height - 94, point.y + dy));
        if (
          placed.some(
            (other) =>
              Math.abs(other.x - candidateX) < other.halfWidth + halfWidth + 4 &&
              candidateY > other.y - other.pinHeight - 4 &&
              candidateY - pinHeight < other.y + 4
          )
        )
          continue;
        x = candidateX;
        y = candidateY;
        break;
      }
    }
    placed.push({ x, y, halfWidth, pinHeight });
    const deltaX = point.x - x;
    const deltaY = point.y + 11 - y;
    pin.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px) translate(-50%, -100%)`;
    pin.style.zIndex = String(Math.round((1 - point.depth) * 100));
    pin.style.setProperty("--stem-length", `${Math.hypot(deltaX, deltaY)}px`);
    pin.style.setProperty("--stem-angle", `${Math.atan2(-deltaX, deltaY)}rad`);
  }
  camera?.highlight(linkedObject ?? documentIndex ?? plannedObject());
}

bindObjectFeedback(pins);
bindObjectFeedback(panel);
renderPanel();
updateScene();
try {
  camera = startScene(host, districts, {
    select,
    unavailable,
    project: layoutPins,
    hover: reflectObject,
  });
} catch (error) {
  console.warn("Atlas Munich 3D preview fell back to the guide list.", error);
  unavailable();
}
