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
