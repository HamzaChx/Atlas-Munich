// ============================================
// Core Data Types for Atlas Munich
// ============================================

// Category identifiers matching the content model
export type CategoryKey =
  | "rent-housing"
  | "kvr-residence"
  | "university-life"
  | "halal-food"
  | "career"
  | "health-insurance"
  | "useful-apps";

// Tags for filtering content
export type ContentTag =
  | "newcomer"
  | "urgent"
  | "documents"
  | "tips"
  | "official"
  | "community-verified"
  | "budget-friendly"
  | "time-sensitive";

// ============================================
// Category
// ============================================
export interface Category {
  id: number;
  key: CategoryKey;
  title: string;
  description: string;
  icon: string; // icon name
  color: string; // tailwind gradient classes
  image?: string;
}

// ============================================
// Journey hub
//
// The four steps the top bar tells as a story. Every category, guide and
// helper belongs to exactly one of them, so a reader picks a stage of their
// move rather than picking a kind of page.
// ============================================
export type HubKey = "map" | "lifestyle" | "community" | "guide";

// ============================================
// Guide / Article
// ============================================
export interface GuideSection {
  id: string;
  /** What the reader does here, verb first: "Register your address". */
  title: string;
  /**
   * The section in one or two sentences, set above the detail. A reader who
   * only skims these should still come away with the right thing to do.
   */
  answer: string;
  content: string;
  /** One mistake that is expensive or cannot be undone, with its consequence. */
  warning?: string;
  subsections?: {
    id: string;
    title: string;
    content: string;
  }[];
}

/** What a fact row on the "Before you go" card is about; each kind has a
    localized label under guidePage.dossier.kinds. */
export type GuideFactKind = "deadline" | "cost" | "where" | "duration" | "money" | "rule";

export interface GuideFact {
  id: string;
  kind: GuideFactKind;
  /** One plain sentence a newcomer can act on. */
  value: string;
}

export interface GuideDocument {
  id: string;
  label: string;
  note?: string;
  /** Situational documents are marked as such on the card. */
  optional?: boolean;
}

/**
 * The "Before you go" summary at the top of a task guide. Every fact here must
 * come from `primarySource` or another official page, checked on the guide's
 * `lastVerified` date; a guide without verified facts simply has no dossier.
 */
export interface GuideDossier {
  /** "bring" to an appointment (the default) or "prepare" for an application. */
  documentsMode?: "bring" | "prepare";
  facts: GuideFact[];
  documents: GuideDocument[];
  /** The official place to book or start, when there is one. */
  action?: { title: string; url: string };
}

/**
 * Something that changes on a known date, or is announced but not law yet.
 * Shown at the top of the guide so a reader sees the new figure before the old
 * one catches them out. Fold it into the prose and drop it once it is old news.
 */
export interface GuideUpdate {
  id: string;
  /** ISO date it takes effect. Left out while it is only planned. */
  from?: string;
  text: string;
}

export interface Guide {
  slug: string;
  /**
   * The overview this guide sits under. An overview is a guide other guides
   * name here: it has no sections of its own and lists its tasks in the order
   * they stand in guides.ts. A guide has one parent at most, one level deep.
   */
  parent?: string;
  title: string;
  /** The title for search engines and shared links, where the page itself does
      not say which city it is about. Falls back to `title`. */
  metaTitle?: string;
  summary: string;
  categoryKey: CategoryKey;
  tags: ContentTag[];
  author?: string;
  lastUpdated: string; // ISO date
  /**
   * When the guide's facts were last checked against `primarySource`, which
   * is not the same as when its prose last changed. Only move this date after
   * actually re-reading the source; the guide page warns once it is more than
   * six months old.
   */
  lastVerified: string; // ISO date
  /** The official page or statute the guide's facts rest on. */
  primarySource: { title: string; url: string };
  readingTime: number; // minutes
  featured?: boolean;
  /** The sections are steps to follow in order, so the page numbers them. */
  ordered?: boolean;
  updates?: GuideUpdate[];
  sections: GuideSection[];
  faqs?: FAQ[];
  resources?: ResourceLink[];
  relatedSlugs?: string[];
  dossier?: GuideDossier;
}

// ============================================
// FAQ
// ============================================
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  categoryKey?: CategoryKey;
  /**
   * Which journey hub answers this question. Set explicitly rather than
   * derived from `categoryKey`, because the food and first-week questions
   * have no category at all and still have to land somewhere.
   */
  hub?: HubKey;
  tags?: ContentTag[];
}

/** The prose of one FAQ in another language, matched to the English by id. */
export interface FaqTranslation {
  question: string;
  answer: string;
}

// ============================================
// Resource Link
// ============================================
export interface ResourceLink {
  id: string;
  title: string;
  url: string;
  type: "official" | "community" | "tool" | "document" | "video";
  description?: string;
}

// ============================================
// Place (for halal food, mosques, etc.)
// ============================================
/* `cowork` and `barber` were declared but never had a single entry, so their
   filter pills could never appear. Replaced by the three leisure families,
   which answer the question the map could not: what is there to actually do. */
export type PlaceCategory =
  | "restaurant"
  | "grocery"
  | "mosque"
  | "butcher"
  | "cafe"
  | "bakery"
  | "study-spot"
  | "sport"
  | "leisure"
  | "park";

export type PriceLevel = "€" | "€€" | "€€€";

export interface Place {
  slug: string;
  name: string;
  category: PlaceCategory;
  address: string;
  district?: string;
  lat?: number;
  lng?: number;
  price?: PriceLevel;
  tags: string[];
  description?: string;
  phone?: string;
  website?: string;
  openingHours?: string;
  verified?: boolean;
  rating?: number;
  reviewCount?: number;
  featured?: boolean;
  instagram?: string;
  /** Distance from the visitor, computed client-side once they share their
      location. Never persisted — absent unless "near me" is active. */
  distanceKm?: number;
}

// ============================================
// Event
// ============================================
export type EventCategory = "career" | "community" | "education" | "cultural" | "networking";

export interface Event {
  slug: string;
  title: string;
  description?: string;
  start: string; // ISO date
  end?: string; // ISO date
  location: string;
  address?: string;
  category: EventCategory;
  organizer?: string;
  link?: string;
  image?: string;
  isFree?: boolean;
  isOnline?: boolean;
}

// ============================================
// App / Tool Recommendation
// ============================================
export interface AppRecommendation {
  slug: string;
  name: string;
  description: string;
  category:
    | "transport"
    | "banking"
    | "communication"
    | "food"
    | "learning"
    | "utilities"
    | "housing";
  platforms: ("ios" | "android" | "web")[];
  icon?: string;
  iosLink?: string;
  androidLink?: string;
  webLink?: string;
  isFree?: boolean;
  rating?: number;
}

// ============================================
// Guide Translation (locale overlay)
// ============================================
// Every entry carries the `id` of the English entry it translates. The overlay
// is matched on that id, never on array position, so reordering or inserting a
// section in guides.ts can no longer slide the French and German prose onto the
// wrong heading.
export interface GuideSectionTranslation {
  id: string;
  title: string;
  answer: string;
  content: string;
  warning?: string;
  subsections?: {
    id: string;
    title: string;
    content: string;
  }[];
}

export interface GuideTranslation {
  title: string;
  metaTitle?: string;
  summary: string;
  updates?: { id: string; text: string }[];
  sections: GuideSectionTranslation[];
  faqs?: {
    id: string;
    question: string;
    answer: string;
  }[];
  resources?: {
    id: string;
    title: string;
    description?: string;
  }[];
  dossier?: {
    facts?: { id: string; value: string }[];
    documents?: { id: string; label: string; note?: string }[];
    action?: { title: string };
  };
}

// ============================================
// Search Result
// ============================================
export interface SearchResult {
  type: "guide" | "faq" | "place" | "event" | "app";
  title: string;
  description: string;
  url: string;
  categoryKey?: CategoryKey;
  tags?: string[];
  score?: number;
}

// ============================================
// Navigation
// ============================================
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  children?: NavItem[];
}

// ============================================
// Breadcrumb
// ============================================
export interface Breadcrumb {
  label: string;
  href?: string;
}

// ============================================
// Testimonial
// ============================================
export interface Testimonial {
  id: string;
  text: string;
  author: string;
  role?: string;
  avatar?: string;
  rating?: number;
}
