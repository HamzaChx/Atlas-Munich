// ============================================
// Atlas Munich Chatbot - AI SDK tool definitions
//
// Structured signals a persona can emit mid-answer, rendered by the client
// as a real block (see ChatBlock in ./types) instead of scraped out of prose
// the way the old [ROUTE:...] marker was.
//
// Every tool but requestLocation has an `execute`, even the ones that only
// draw a card. A tool without a result ends the model's turn, so a citation
// that came before the answer used to swallow the answer. requestLocation is
// the exception on purpose: there is nothing to say until the user decides.
// ============================================

import { tool, jsonSchema, type ToolSet } from "ai";
import type { ChatbotType } from "./types";
import type { PlaceCategory } from "@/types";
import { guides } from "@/data/guides";
import { localizeGuide } from "@/data/guides-i18n";
import { relevantExcerpt, searchContent } from "@/data/content-search";
import type { Locale } from "@/i18n/routing";
import { places } from "@/data/places";
import { filterPlaces } from "@/data/places-search";
import { logAbstention } from "@/lib/abstention-log";
import { createOfficialWebSearchTool } from "./models";

export interface ProposeHandoffInput {
  chatbot: ChatbotType;
  reason: string;
}

/**
 * The model only decides *whether* and *why* to offer a handoff. The client
 * renders a confirm/deny card, and a later, separate user action (not this
 * model turn) decides whether the handoff actually happens.
 */
export const proposeHandoffTool = tool({
  description:
    "Offer to connect the user with a specialist persona (riad, dalilah, ilham, or loubna). Shows the user a confirm/deny card, it does not navigate them automatically, so always also answer their question yourself in the same turn.",
  inputSchema: jsonSchema<ProposeHandoffInput>({
    type: "object",
    properties: {
      chatbot: {
        type: "string",
        enum: ["riad", "dalilah", "ilham", "loubna"],
        description: "Which specialist to hand off to.",
      },
      reason: {
        type: "string",
        description:
          "A short, specific summary of what the user needs. Shown to them as your explanation, and reused as the specialist's first context if they accept.",
      },
    },
    required: ["chatbot", "reason"],
    additionalProperties: false,
  }),
  execute: async () => ({ cardShown: true }),
});

/** Kept in sync by hand with `PlaceCategory` in @/types, small, stable union. */
const PLACE_CATEGORIES = [
  "restaurant",
  "grocery",
  "mosque",
  "butcher",
  "cafe",
  "bakery",
  "study-spot",
  "sport",
  "leisure",
  "park",
] as const satisfies readonly PlaceCategory[];

export interface CitedGuide {
  slug: string;
  title: string;
  summary: string;
}

/**
 * The model names a guide, we supply its title and summary. It used to write
 * those itself, which let it cite a guide that does not exist, or describe a
 * real one wrongly.
 */
function buildCiteGuideTool(locale: Locale) {
  return tool({
    description:
      "Show a card linking to one Atlas Munich guide, so the user can open it without leaving the chat. Only for a guide that directly answers their question. Call it at most once per answer, and still write the answer itself.",
    inputSchema: jsonSchema<{ slug: string }>({
      type: "object",
      properties: {
        slug: {
          type: "string",
          enum: guides.map((guide) => guide.slug),
          description: "The guide's slug.",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    }),
    execute: async ({ slug }: { slug: string }): Promise<CitedGuide | { error: string }> => {
      const guide = guides.find((candidate) => candidate.slug === slug);
      if (!guide) return { error: "There is no such guide." };
      const { title, summary } = await localizeGuide(guide, locale);
      return { slug, title, summary };
    },
  });
}

/** Zero-confidence fallback. No args: its whole point is a structured "I
    don't know, ask the community" signal instead of a guess. */
export const showWhatsAppFallbackTool = tool({
  description:
    "Show a card inviting the user to ask the community. Call this instead of guessing when neither your guides nor searchGuidesAndFaqs answer the question. Still write one or two sentences saying what we could not verify and who would know.",
  inputSchema: jsonSchema<Record<string, never>>({
    type: "object",
    properties: {},
    required: [],
    additionalProperties: false,
  }),
  execute: async () => ({ cardShown: true }),
});

/** Whole paragraphs from our own pages, for the model to answer from. */
function buildSearchContentTool(locale: Locale, persona: ChatbotType) {
  return tool({
    description:
      "Search the full text of Atlas Munich's guides and FAQs. Returns the passages that match, with their facts and figures. Works in English, French and German. Returns nothing when we have not written about the topic.",
    inputSchema: jsonSchema<{ query: string }>({
      type: "object",
      properties: {
        query: { type: "string", description: "What to search for, in the user's own words." },
      },
      required: ["query"],
      additionalProperties: false,
    }),
    execute: async ({ query }: { query: string }) => {
      const hits = await searchContent(query, locale, { limit: 5 });
      if (hits.length === 0) logAbstention({ persona, matchedGuide: false });

      return {
        passages: hits.map((hit) => ({
          title: hit.guideTitle ? `${hit.guideTitle}: ${hit.heading}` : hit.heading,
          text: relevantExcerpt(hit.body, query),
          href: hit.href,
          slug: hit.slug ?? null,
          factsCheckedOn: hit.lastVerified ?? null,
        })),
      };
    },
  });
}

export interface SuggestFollowUpsInput {
  suggestions: string[];
}

/** Renders up to 2 follow-up questions as chips below the answer. The
    orchestrator ends the turn after it, once there is an answer to follow. */
export const suggestFollowUpsTool = tool({
  description:
    "Offer 2 short, concrete follow-up questions the user might naturally ask next, in the same language as your reply. Call it last, after the answer is written. Skip for simple greetings or when you already asked a clarifying question.",
  inputSchema: jsonSchema<SuggestFollowUpsInput>({
    type: "object",
    properties: {
      suggestions: {
        type: "array",
        items: { type: "string" },
        minItems: 1,
        maxItems: 2,
        description: "Up to 2 concise follow-up questions (max 10 words each).",
      },
    },
    required: ["suggestions"],
    additionalProperties: false,
  }),
  execute: async () => ({ cardShown: true }),
});

export interface RequestLocationInput {
  reason: string;
}

/**
 * No `execute`, so the turn ends here: the client
 * renders a confirm/deny card; only a real click triggers the browser's own
 * geolocation permission prompt via useGeolocation. Coordinates, once
 * granted, travel back to the server as `userLocation` on the next request,
 * never through model-visible text, never stored beyond that request.
 */
export const requestLocationTool = tool({
  description:
    'Ask the user to share their current location so searchPlaces can search a radius around them instead of a named place. Shows a confirm/deny card, it does not grant access automatically, so don\'t assume it succeeded; the user\'s next message will simply carry a location if they accepted. Only call this when the user\'s request depends on where they are right now ("near me", "close to me", "what\'s around here") and no landmark, address or district was given to search by instead.',
  inputSchema: jsonSchema<RequestLocationInput>({
    type: "object",
    properties: {
      reason: {
        type: "string",
        description:
          "A short, specific reason shown to the user, e.g. 'to find halal spots closest to you'.",
      },
    },
    required: ["reason"],
    additionalProperties: false,
  }),
});

const RADIUS_OPTIONS_KM = [1, 3, 5, 10] as const;

/**
 * Builds the request-scoped tool set for Zellija. A factory, not a static
 * object, because the guide tools need the reader's language, and searchPlaces
 * needs the reader's opted-in coordinates (if any) to search by radius. Both
 * are only known once a request comes in.
 */
export function buildZellijaTools(locale: Locale, userLocation?: { lat: number; lng: number }) {
  return {
    ...buildSharedTools(locale, "zellija"),
    proposeHandoff: proposeHandoffTool,
    requestLocation: requestLocationTool,

    searchPlaces: tool({
      description:
        "Search Munich places (halal restaurants, mosques, groceries, study spots, and more) matching the user's request. Results render as a live map for the user, so you don't need to list addresses yourself, just describe what you found in a sentence or two. Pass null for any filter you don't need, rather than omitting it. Set useUserLocation true (with radiusKm) for a \"near me\" style request instead of guessing a district, if the user hasn't shared their location yet this returns locationNeeded: true instead of places, meaning call requestLocation next rather than reporting zero results.",
      // OpenAI's strict tool schemas don't support optional properties, every
      // key must be listed in `required`, with `null` as an explicit value for
      // anything the model chooses not to set. An omitted `required` entry
      // here previously made this schema invalid, which silently broke tool
      // calling for the whole request, not just this one tool.
      inputSchema: jsonSchema<{
        query: string | null;
        category: PlaceCategory | null;
        district: string | null;
        useUserLocation: boolean;
        radiusKm: (typeof RADIUS_OPTIONS_KM)[number] | null;
      }>({
        type: "object",
        properties: {
          query: {
            type: ["string", "null"],
            description: "Free-text search, e.g. a cuisine or a place name.",
          },
          category: {
            type: ["string", "null"],
            enum: [...PLACE_CATEGORIES, null],
            description: "Narrow to one place category.",
          },
          district: {
            type: ["string", "null"],
            description: "Narrow to a Munich district/neighbourhood.",
          },
          useUserLocation: {
            type: "boolean",
            description:
              "Search a radius around the user's own opted-in location instead of a district. Only meaningful together with radiusKm.",
          },
          radiusKm: {
            type: ["number", "null"],
            enum: [...RADIUS_OPTIONS_KM, null],
            description:
              "Radius in km around the user's location. Only used when useUserLocation is true; pass null otherwise or to default to 3km.",
          },
        },
        required: ["query", "category", "district", "useUserLocation", "radiusKm"],
        additionalProperties: false,
      }),
      execute: async ({
        query,
        category,
        district,
        useUserLocation,
        radiusKm,
      }: {
        query: string | null;
        category: PlaceCategory | null;
        district: string | null;
        useUserLocation: boolean;
        radiusKm: (typeof RADIUS_OPTIONS_KM)[number] | null;
      }) => {
        if (useUserLocation && !userLocation) {
          return { places: [], locationNeeded: true };
        }

        let matches = filterPlaces(places, {
          query: query ?? undefined,
          category: category ?? undefined,
          district: useUserLocation ? undefined : (district ?? undefined),
          near:
            useUserLocation && userLocation
              ? { ...userLocation, radiusKm: radiusKm ?? 3 }
              : undefined,
        });

        // `district` only matches the dataset's formal district names
        // (e.g. "Schwabing"). A model-guessed district is often a landmark
        // or U-Bahn stop instead (e.g. "Münchner Freiheit"), which never
        // matches there. Retrying with query+district joined into one string
        // used to require both to appear together in the same field, which
        // they almost never do (the landmark shows up in one place's
        // description, the food term in another's), that silently returned
        // zero results for completely reasonable searches like "meat near
        // Münchner Freiheit". Drop the district constraint instead: prefer
        // the food-term query on its own, and only fall back to searching
        // for the district/landmark text when no query was given at all.
        if (!useUserLocation && matches.length === 0 && district) {
          matches = filterPlaces(places, {
            query: query ?? district,
            category: category ?? undefined,
          });
        }

        return { places: matches.slice(0, 5) };
      },
    }),
  };
}

/** What every persona needs to answer from our pages rather than from memory. */
function buildSharedTools(locale: Locale, persona: ChatbotType) {
  return {
    searchGuidesAndFaqs: buildSearchContentTool(locale, persona),
    citeGuide: buildCiteGuideTool(locale),
    showWhatsAppFallback: showWhatsAppFallbackTool,
    suggestFollowUps: suggestFollowUpsTool,
  };
}

export function toolsForChatbot(
  chatbotType: ChatbotType,
  locale: Locale,
  userLocation?: { lat: number; lng: number },
  options: { enableWebSearch?: boolean } = {}
): ToolSet {
  return {
    ...(chatbotType === "zellija"
      ? buildZellijaTools(locale, userLocation)
      : buildSharedTools(locale, chatbotType)),
    // Live German rules, on allowlisted official portals only.
    ...(options.enableWebSearch ? { webSearch: createOfficialWebSearchTool() } : {}),
  };
}
