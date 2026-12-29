import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it.each(["development", "production"] as const)(
  "limits React's eval permission in %s",
  async (mode) => {
    vi.stubEnv("NODE_ENV", mode);
    const { default: config } = await import("../next.config");
    const rules = await config.headers!();
    const csp = rules
      .find((rule) => rule.source === "/:path*")
      ?.headers.find((header) => header.key === "Content-Security-Policy")?.value;

    expect(csp).toContain("script-src 'self'");
    if (mode === "development") expect(csp).toMatch(/script-src [^;]*'unsafe-eval'/);
    else expect(csp).not.toContain("'unsafe-eval'");
  }
);

/* The assistants take voice notes and read photos through blob: previews. */
it("lets the chat use the microphone and preview photos", async () => {
  const { default: config } = await import("../next.config");
  const headers = (await config.headers!()).find((rule) => rule.source === "/:path*")!.headers;
  const value = (key: string) => headers.find((header) => header.key === key)?.value;
  expect(value("Permissions-Policy")).toContain("microphone=(self)");
  expect(value("Content-Security-Policy")).toMatch(/img-src [^;]*blob:/);
});
