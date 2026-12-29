import { guides } from "../../src/data/guides.ts";
import { categories } from "../../messages/en.json";
import { startScene } from "./scene.js";

const icons = __ATLAS_ICONS__;
const site = "https://atlasmunich.de/guides";
const catalog = [
  {
    key: "rent-housing",
    building: "The Shared Flat",
    color: "#8f4735",
    tint: "#f7e5d7",
    icon: "house",
    station: "Kitchen noticeboard",
    collection: "House notes",
    theme: "flat",
    position: [-9.7, 2.67],
    marker: 4.83,
    labels: { "find-apartment-munich": "Finding a flat" },
  },
  {
    key: "kvr-residence",
    building: "The Town Hall",
    color: "#5b4e83",
    tint: "#eee8fa",
    icon: "landmark",
    station: "Service counter",
    collection: "Public records",
    theme: "civic",
    position: [0.1, -6.73],
    marker: 6.76,
    labels: {
      "first-30-days-munich": "First 30 days",
      "anmeldung-city-registration": "Anmeldung",
      "residence-permit-students": "Residence permit",
      "change-or-leave-studies": "Changing studies",
    },
  },
  {
    key: "health-insurance",
    building: "The Health Centre",
    color: "#2b6b57",
    tint: "#e1eee3",
    icon: "heart-pulse",
    station: "Reception desk",
    collection: "Patient information",
    theme: "clinic",
    position: [8.8, -5.75],
    marker: 3.18,
    labels: { "student-health-insurance": "Health insurance" },
  },
  {
    key: "university-life",
    building: "The University",
    color: "#76551d",
    tint: "#f5ebce",
    icon: "graduation-cap",
    station: "Lecture notes",
    collection: "Student handbook",
    theme: "lecture",
    position: [-8.8, -6.4],
    marker: 4.38,
    labels: { "student-life-munich": "Student life" },
  },
  {
    key: "career",
    building: "The Job Centre",
    color: "#395782",
    tint: "#e6edf9",
    icon: "briefcase-business",
    station: "Workshop files",
    collection: "Career resources",
    theme: "loft",
    position: [8.7, 2.3],
    marker: 4.7,
    labels: {
      "find-werkstudent-job": "Student jobs",
      "stay-after-graduation": "After graduation",
      "first-tax-return": "Tax return",
    },
  },
  {
    key: "useful-apps",
    building: "The Corner Shop",
    color: "#466834",
    tint: "#e9efd9",
    icon: "store",
    station: "Market counter",
    collection: "Pocket guides",
    theme: "market",
    position: [0.18, 3.83],
    marker: 2.64,
    labels: {
      "letters-contracts-scams": "Letters & contracts",
      "essential-apps-munich": "Essential apps",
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

const host = document.querySelector("#canvas-host");
const stage = host.closest(".stage");
const panel = document.querySelector("#panel");
const cabinet = document.querySelector(".guide-panel");
const sign = document.querySelector("#directory-sign");
const pins = document.querySelector("#pins");
const query = document.querySelector("#search");
const searchStatus = document.querySelector("#search-status");
const mapMode = document.querySelector("#map-mode");
const listMode = document.querySelector("#list-mode");
const place = document.querySelector("#place-name");
const hint = document.querySelector("#map-hint");
const narrow = window.matchMedia("(max-width: 840px)");
const compact = window.matchMedia("(max-width: 540px)");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
let mode = "map";
let selected = null;
let documentIndex = null;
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
  query.value = "";
  mapMode.setAttribute("aria-pressed", String(mode === "map"));
  listMode.setAttribute("aria-pressed", String(mode === "list"));
  if (next === "map") openMap(false);
  else {
    selected = null;
    documentIndex = null;
    updateScene();
    renderPanel();
  }
}

function openMap(focus = true) {
  selected = null;
  documentIndex = null;
  updateScene();
  renderPanel(focus);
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

function openGuide(districtIndex, index, focus = true) {
  selected = districtIndex;
  documentIndex = index;
  query.value = "";
  updateScene();
  renderPanel(focus);
}

function updateScene() {
  const district = districts[selected];
  if (district) {
    place.textContent = district.building.toUpperCase();
    hint.innerHTML = `${icon("file-text")} Pick a file to open its guide`;
    pins.innerHTML = district.guides
      .map(
        (guide, index) =>
          `<button type="button" class="pin file-pin" data-index="${index}" aria-pressed="${index === documentIndex}" style="${palette(district)}" aria-label="${escapeHTML(guide.title)}" hidden>${topicIcon(district, "file-text")}${escapeHTML(district.labels[guide.slug] ?? guide.title)}</button>`
      )
      .join("");
  } else {
    place.textContent = "MUNICH, DE";
    hint.innerHTML = `${icon("move")} Drag to orbit <span class="hint-divider"></span> Pick a building to enter`;
    pins.innerHTML = districts
      .map(
        (entry, index) =>
          `<button type="button" class="pin" data-index="${index}" style="${palette(entry)}" aria-label="${escapeHTML(entry.title)}: ${escapeHTML(entry.building)}" hidden>${topicIcon(entry)}${escapeHTML(entry.title)}</button>`
      )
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
  const rows = district.guides.map((guide, index) =>
    directoryRow({
      title: guide.title,
      detail: `${guide.readingTime} min read`,
      district,
      symbol: "file-text",
      action: "guide",
      index,
    })
  );
  return `${backButton(webglAvailable ? "Neighborhood" : "All guides", "map")}
    <div class="room-heading">
      ${sectionHeader(district.building, null, district.title, district.icon)}
    </div>
    <h3 class="shelf-label">${escapeHTML(district.collection)}</h3>
    <div class="directory room-shelf">${rows.join("")}</div>`;
}

function guideContent(district, guide) {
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
  return `${backButton(mode === "list" ? "All guides" : district.building, "room")}
    <div class="room-heading open-file">
      ${sectionHeader(guide.title, guide.summary, "Guide file", "file-text")}
      <p class="guide-meta">${guide.readingTime} min read · Checked ${date}</p>
      <a class="read-link" href="${site}/${guide.slug}">Read full guide ${icon("arrow-up-right")}</a>
    </div>
    ${docItems.length ? `<section class="file-checklist"><h3>Documents to prepare</h3><ul class="document-list">${docItems.join("")}</ul></section>` : ""}
    <h3>Inside this guide</h3>
    <ul class="section-links">${links.join("")}</ul>
    ${guide.primarySource ? `<a class="source-link" href="${escapeHTML(guide.primarySource.url)}">Official source ${icon("arrow-up-right")}</a>` : ""}`;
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
  sign.textContent = active?.station ?? "Neighborhood directory";
  if (search || (!district && mode === "list")) {
    panel.innerHTML = searchContent(search);
  } else if (district && documentIndex !== null) {
    panel.innerHTML = guideContent(district, district.guides[documentIndex]);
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
mapMode.addEventListener("click", () => setMode("map"));
listMode.addEventListener("click", () => setMode("list"));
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
      mode === "list" ? setMode("list") : openMap();
      break;
    case "room":
      mode === "list" ? setMode("list") : openRoom(selected);
      break;
    case "result": {
      const match = guideIndex[index];
      openGuide(match.districtIndex, match.index);
      break;
    }
  }
});

function select(index) {
  if (selected === null) openRoom(index);
  else openGuide(selected, index);
}

pins.addEventListener("click", (event) => {
  const button = event.target.closest(".pin");
  if (button) select(Number(button.dataset.index));
});

const pinOffsets = [0, -26, 26, -54, 54, -82, 82]
  .flatMap((x) => [0, -23, 23, -47, 47, -71, 71].map((y) => [x, y]))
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
}

renderPanel();
updateScene();
try {
  camera = startScene(host, districts, { select, unavailable, project: layoutPins });
} catch (error) {
  console.warn("Atlas Munich 3D preview fell back to the guide list.", error);
  unavailable();
}
