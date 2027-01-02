import { createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "@/app/api/inbound-email/route";

const KEY = Buffer.from("a-test-signing-secret-of-32-bytes");

function webhook(event: object, key = KEY) {
  const body = JSON.stringify(event);
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = createHmac("sha256", key).update(`msg_1.${timestamp}.${body}`).digest("base64");
  return new Request("http://localhost/api/inbound-email", {
    method: "POST",
    body,
    headers: {
      "svix-id": "msg_1",
      "svix-timestamp": timestamp,
      "svix-signature": `v1,${signature}`,
    },
  });
}

const received = { type: "email.received", data: { email_id: "mail_1" } };
const email = {
  id: "mail_1",
  from: 'Jane "J" Doe <jane@example.com>',
  reply_to: null,
  subject: "Salam",
  text: "Hello",
  html: null,
  attachments: [{ id: "file_1" }],
};
const file = { filename: "a.pdf", content_type: "application/pdf", download_url: "https://x/a" };

/** Stands in for Resend's API. */
const api = vi.fn<(url: string, init: RequestInit) => Promise<Response>>();

beforeEach(() => {
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("RESEND_WEBHOOK_SECRET", `whsec_${KEY.toString("base64")}`);
  vi.stubEnv("CONTACT_FORWARD_TO", "me@example.com");
  vi.stubGlobal("fetch", api);
  api.mockImplementation(async (url) => {
    if (url.includes("/attachments")) return Response.json({ data: [file] });
    if (url.includes("/receiving/")) return Response.json(email);
    return Response.json({ id: "sent_1" });
  });
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  api.mockReset();
});

describe("POST /api/inbound-email", () => {
  it("forwards the message so that a reply reaches its sender", async () => {
    expect((await POST(webhook(received))).status).toBe(200);

    const [url, init] = api.mock.lastCall!;
    expect(url).toMatch(/\/emails$/);
    expect(new Headers(init.headers).get("Idempotency-Key")).toBe("forward/mail_1");
    expect(JSON.parse(init.body as string)).toMatchObject({
      from: '"Jane J Doe via Atlas Munich" <support@atlasmunich.de>',
      to: "me@example.com",
      reply_to: email.from,
      subject: "Salam",
      text: "Hello",
      attachments: [{ filename: "a.pdf", path: "https://x/a" }],
    });
  });

  it("refuses an event Resend did not sign", async () => {
    expect((await POST(webhook(received, Buffer.from("someone else")))).status).toBe(400);
    expect(api).not.toHaveBeenCalled();
  });

  it("ignores other events", async () => {
    expect((await POST(webhook({ type: "email.sent", data: {} }))).status).toBe(200);
    expect(api).not.toHaveBeenCalled();
  });

  it("asks for a retry when Resend fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    api.mockImplementation(async () =>
      Response.json({ name: "application_error", message: "down" }, { status: 500 })
    );
    expect((await POST(webhook(received))).status).toBe(500);
  });

  it("says so when forwarding is not configured", async () => {
    vi.stubEnv("CONTACT_FORWARD_TO", "");
    expect((await POST(webhook(received))).status).toBe(503);
  });
});
