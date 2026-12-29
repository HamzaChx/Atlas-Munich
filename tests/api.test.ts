import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET as search } from "@/app/api/search/route";
import { POST as chat } from "@/app/api/chat/route";
import { checkRateLimit } from "@/lib/rate-limit";

const url = "http://localhost/api";
let visitor = 0;
/** Each test is a new visitor, so none inherits another's allowance. */
const headers = () => ({ "x-forwarded-for": `203.0.113.${visitor}` });

beforeEach(() => {
  visitor += 1;
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

describe("GET /api/search", () => {
  it("finds guides and places while someone is still typing", async () => {
    const response = await search(
      new NextRequest(`${url}/search?q=anmeld&locale=de`, { headers: headers() })
    );
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.guides[0].href).toContain("/guides/");
  });

  it("answers an empty query with nothing", async () => {
    const response = await search(new NextRequest(`${url}/search?q=`, { headers: headers() }));
    expect((await response.json()).guides).toEqual([]);
  });
});

describe("POST /api/chat", () => {
  const post = (body: string) =>
    chat(new NextRequest(`${url}/chat`, { method: "POST", body, headers: headers() }));
  const valid = JSON.stringify({
    messages: [{ role: "user", content: "Salam" }],
    chatbotType: "zellija",
  });

  it("refuses what is not a chat request", async () => {
    expect((await post("not json")).status).toBe(400);
    expect((await post("{}")).status).toBe(400);
  });

  it("refuses a file that is not what it claims to be", async () => {
    const attachments = [{ mediaType: "application/pdf", data: btoa("not a pdf at all") }];
    expect((await post(JSON.stringify({ ...JSON.parse(valid), attachments }))).status).toBe(400);
  });

  it("says so when no key is configured", async () => {
    vi.stubEnv("OPENAI_API_KEY", "");
    vi.stubEnv("AI_GATEWAY_API_KEY", "");
    expect((await post(valid)).status).toBe(503);
  });

  it("slows a single visitor down, and says for how long", async () => {
    vi.stubEnv("OPENAI_API_KEY", "");
    vi.stubEnv("AI_GATEWAY_API_KEY", "");
    for (let i = 0; i < 20; i++) await post(valid);
    const response = await post(valid);
    expect(response.status).toBe(429);
    expect(Number(response.headers.get("Retry-After"))).toBeGreaterThan(0);
  });
});

describe("checkRateLimit", () => {
  it("counts each route on its own and starts over after the window", () => {
    vi.useFakeTimers();
    const id = "198.51.100.1";
    for (let i = 0; i < 30; i++) checkRateLimit("directions", id);
    expect(checkRateLimit("directions", id).allowed).toBe(false);
    expect(checkRateLimit("search", id).allowed).toBe(true);
    vi.advanceTimersByTime(61_000);
    expect(checkRateLimit("directions", id).allowed).toBe(true);
  });
});
