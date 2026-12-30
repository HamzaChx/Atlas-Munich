import { afterEach, expect, it, vi } from "vitest";
import { MockLanguageModelV3, simulateReadableStream } from "ai/test";
import type { LanguageModelV3StreamPart } from "@ai-sdk/provider";

const { answer } = vi.hoisted(() => ({ answer: { model: undefined as unknown } }));

vi.mock("@/chatbot/models", async (original) => ({
  ...(await original<typeof import("@/chatbot/models")>()),
  resolveModel: (tier: string) => ({
    tier,
    modelId: "mock",
    provider: "openai-direct",
    model: answer.model,
  }),
}));

import { orchestrateChatResponse } from "@/chatbot/orchestrator";

const usage = {
  inputTokens: { total: 1, noCache: 1, cacheRead: undefined, cacheWrite: undefined },
  outputTokens: { total: 1, text: 1, reasoning: undefined },
};
const text = (delta: string): LanguageModelV3StreamPart[] => [
  { type: "text-start", id: "1" },
  { type: "text-delta", id: "1", delta },
  { type: "text-end", id: "1" },
];
const call = (toolName: string, input: unknown): LanguageModelV3StreamPart => ({
  type: "tool-call",
  toolCallId: toolName,
  toolName,
  input: JSON.stringify(input),
});

/** A model that plays the given steps. The classifier gets no usable answer,
    so the turn runs on the built-in rules. */
function play(steps: LanguageModelV3StreamPart[][]) {
  let step = 0;
  const model = new MockLanguageModelV3({
    doGenerate: async () => {
      throw new Error("no classifier");
    },
    doStream: async () => ({
      stream: simulateReadableStream({
        chunks: [
          { type: "stream-start", warnings: [] },
          ...steps[step++],
          { type: "finish", usage, finishReason: { unified: "stop", raw: undefined } },
        ] satisfies LanguageModelV3StreamPart[],
      }),
    }),
  });
  answer.model = model;
  return model;
}

const ask = (content: string) =>
  orchestrateChatResponse({
    conversation: [{ role: "user", content }],
    chatbotType: "dalilah",
    locale: "en",
    currentPath: "/",
  });

afterEach(() => {
  vi.restoreAllMocks();
});

it("grounds an answer, cites the guide, and stops once the follow-ups are out", async () => {
  const log = vi.spyOn(console, "log").mockImplementation(() => {});
  const model = play([
    [call("citeGuide", { slug: "anmeldung-city-registration" })],
    [...text("Bring your passport."), call("suggestFollowUps", { suggestions: ["And after?"] })],
    text("Said twice."),
  ]);
  const response = await ask("What documents do I need for the Anmeldung?");
  const body = await response.text();

  expect(response.headers.get("x-atlas-sources")).toContain("anmeldung-city-registration@20");
  expect(body).toContain("Bring your passport.");
  expect(body).not.toContain("Said twice.");
  expect(JSON.stringify(model.doStreamCalls[0].prompt)).toContain("retrieved-grounding");

  const trace = log.mock.calls.map(([line]) => String(line)).join("\n");
  expect(trace).toContain("atlas_ask_trace");
  expect(trace).not.toMatch(/What documents|Bring your passport/);
});

it("gives a contextual guide question the exact localized checklist and official source", async () => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  const model = play([text("Voici les documents.")]);
  const response = await orchestrateChatResponse({
    conversation: [{ role: "user", content: "Quels documents dois-je apporter ?" }],
    chatbotType: "zellija",
    locale: "fr",
    currentPath: "/guides/anmeldung-city-registration",
  });
  await response.text();

  const prompt = JSON.stringify(model.doStreamCalls[0].prompt);
  expect(prompt).toContain("<open-guide-reference>");
  expect(prompt).toContain("/guides/anmeldung-city-registration");
  expect(prompt).toContain("Wohnungsgeberbestätigung");
  expect(prompt).toContain("https://stadt.muenchen.de/");
});

it("keeps the last step for the answer when the cards came first", async () => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  const cite = [call("citeGuide", { slug: "anmeldung-city-registration" })];
  const model = play([cite, cite, cite, text("Bring your passport.")]);
  expect(await (await ask("Anmeldung?")).text()).toContain("Bring your passport.");
  expect(model.doStreamCalls.map((step) => step.toolChoice?.type)).toEqual([
    "auto",
    "auto",
    "auto",
    "none",
  ]);
});

it("writes a slip from explicitly shared statuses and surfaces a real guide section", async () => {
  const log = vi.spyOn(console, "log").mockImplementation(() => {});
  const model = play([text("Here are the papers to check.")]);
  const slug = "anmeldung-city-registration";
  const response = await orchestrateChatResponse({
    conversation: [{ role: "user", content: "What documents do I need for the Anmeldung?" }],
    chatbotType: "zellija",
    locale: "en",
    currentPath: `/guides/${slug}`,
    guideSlip: { slug, documents: [{ id: "valid-id", checked: true }] },
  });

  expect(await response.text()).toContain("Here are the papers to check.");
  expect(response.headers.get("x-atlas-guide-section")).toBe("what-you-need");
  const turn = model.doStreamCalls[0];
  const prompt = JSON.stringify(turn.prompt);
  const slip = prompt.split("<guide-checklist-slip>")[1]?.split("</guide-checklist-slip>")[0];
  expect(slip).toContain("Valid passport or ID card: marked on the checklist");
  expect(slip).not.toContain("Wohnungsgeberbestätigung");
  expect(turn.tools?.map(({ name }) => name)).not.toContain("suggestFollowUps");
  expect(JSON.stringify(log.mock.calls)).not.toContain("marked on the checklist");
});

it("does not write the conversation to the log when the provider fails", async () => {
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  play([[{ type: "error", error: new Error("provider down") }]]);
  await (await ask("My secret question about Anmeldung")).text();

  expect(error).toHaveBeenCalled();
  expect(JSON.stringify(error.mock.calls)).not.toContain("secret question");
});
