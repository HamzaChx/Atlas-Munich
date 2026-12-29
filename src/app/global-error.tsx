"use client";

import { buttonVariants } from "@/components/ui/button";
import { useEffect } from "react";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-zinc-900 antialiased">
        <div className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-6 text-center">
          <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Atlas Munich hit a snag.
          </h1>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-zinc-500">
            The app failed to load. Reloading usually fixes it.
          </p>
          <button onClick={reset} className={buttonVariants({ className: "mt-6" })}>
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
