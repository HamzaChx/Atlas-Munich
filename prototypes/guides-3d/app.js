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
    position: [0.1, -6.73],
    marker: 4.84,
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
    position: [-8.8, -6.4],
    marker: 4.61,
    labels: { "student-life-munich": "Student life" },
  },
  {
    key: "career",
    building: "The Job Centre",
    color: "#395782",
    tint: "#e6edf9",
    icon: "briefcase-business",
    position: [8.7, 2.3],
    marker: 4.15,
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
    position: [0.18, 3.83],
    marker: 3.36,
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
const panel = document.querySelector("#panel");
const pins = document.querySelector("#pins");
const query = document.querySelector("#search");
const searchStatus = document.querySelector("#search-status");
const mapMode = document.querySelector("#map-mode");
const listMode = document.querySelector("#list-mode");
const place = document.querySelector("#place-name");
const hint = document.querySelector("#map-hint");
const narrow = window.matchMedia("(max-width: 840px)");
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
  renderPanel(focus);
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
    hint.innerHTML = `${icon("file-text")} Pick a folder to open its guide`;
    pins.innerHTML = district.guides
      .map(
        (guide, index) =>
          `<button type="button" class="pin" data-index="${index}" style="${palette(district)}" aria-label="${escapeHTML(guide.title)}" hidden>${topicIcon(district, "file-text")}${escapeHTML(district.labels[guide.slug] ?? guide.title)}</button>`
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
    <div class="room-heading" style="${palette(district)}">
      ${sectionHeader(district.building, district.description, district.title.toUpperCase(), district.icon)}
    </div>
    <h3>Guides in this building</h3>
    <div class="directory">${rows.join("")}</div>`;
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
    <div class="room-heading" style="${palette(district)}">
      ${sectionHeader(guide.title, guide.summary, district.title.toUpperCase(), district.icon)}
      <p class="guide-meta">${guide.readingTime} min read · Checked ${date}</p>
      <a class="read-link" href="${site}/${guide.slug}">Read full guide ${icon("arrow-up-right")}</a>
    </div>
    ${docItems.length ? `<h3>Documents to prepare</h3><ul class="document-list" style="${palette(district)}">${docItems.join("")}</ul>` : ""}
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
    panel.innerHTML = `${sectionHeader("Explore the neighborhood", null, "DESTINATIONS")}<div class="directory">${rows.join("")}</div>`;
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
  document.querySelector(".stage").classList.add("no-webgl");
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

renderPanel();
updateScene();
try {
  camera = startScene(host, districts, {
    select,
    unavailable,
    project(points) {
      const bounds = host.getBoundingClientRect();
      Array.from(pins.children).forEach((pin, index) => {
        const point = points[index];
        if (!point) return;
        pin.hidden =
          point.x < -24 ||
          point.x > bounds.width + 24 ||
          point.y < -15 ||
          point.y > bounds.height + 38;
        pin.style.transform = `translate(${Math.round(point.x)}px, ${Math.round(point.y)}px) translate(-50%, -100%)`;
        pin.style.zIndex = String(Math.round((1 - point.depth) * 100));
      });
    },
  });
} catch (error) {
  console.warn("Atlas Munich 3D preview fell back to the guide list.", error);
  unavailable();
}
