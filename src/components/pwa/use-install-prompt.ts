"use client";

// ============================================
// Atlas Munich – install prompt plumbing
//
// `beforeinstallprompt` fires once, on window, and the event is only usable
// while it's alive. Two places want it (the banner and the More sheet), so it
// is captured once into a module-level store and subscribed to from there
// rather than raced for by two components' effects.
// ============================================

import * as React from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferredEvent: BeforeInstallPromptEvent | null = null;
let listening = false;
const subscribers = new Set<() => void>();

function emit() {
  subscribers.forEach((fn) => fn());
}

function startListening() {
  if (listening || typeof window === "undefined") return;
  listening = true;

  window.addEventListener("beforeinstallprompt", (event) => {
    // Chrome shows its own mini-infobar unless the event is preempted.
    event.preventDefault();
    deferredEvent = event as BeforeInstallPromptEvent;
    emit();
  });

  window.addEventListener("appinstalled", () => {
    deferredEvent = null;
    emit();
  });
}

const VISITS_KEY = "atlas-visit-count";
const DISMISSED_KEY = "atlas-install-dismissed";

/** Count once per document, including when Strict Mode replays effects. */
let counted = false;
export function shouldOfferInstall() {
  try {
    if (localStorage.getItem(DISMISSED_KEY) === "true") return false;
    let visits = Number(localStorage.getItem(VISITS_KEY) ?? "0");
    if (!counted) {
      localStorage.setItem(VISITS_KEY, String(++visits));
      counted = true;
    }
    return visits >= 2;
  } catch {
    return false;
  }
}

export function useInstallPrompt() {
  const [canInstall, setCanInstall] = React.useState(false);
  const [isIos, setIsIos] = React.useState(false);
  const [isInstalled, setIsInstalled] = React.useState(false);

  React.useEffect(() => {
    startListening();
    const standaloneQuery = window.matchMedia("(display-mode: standalone)");
    const navigatorWithStandalone = window.navigator as Navigator & { standalone?: boolean };

    const sync = () => {
      const iosDevice =
        /iPad|iPhone|iPod/i.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

      setCanInstall(deferredEvent !== null);
      setIsIos(iosDevice);
      setIsInstalled(standaloneQuery.matches || navigatorWithStandalone.standalone === true);
    };

    subscribers.add(sync);
    standaloneQuery.addEventListener("change", sync);
    sync();
    return () => {
      subscribers.delete(sync);
      standaloneQuery.removeEventListener("change", sync);
    };
  }, []);

  const promptInstall = React.useCallback(async () => {
    const event = deferredEvent;
    if (!event) return "unavailable" as const;
    await event.prompt();
    const { outcome } = await event.userChoice;
    // The event is single-use: once prompted it can never be replayed.
    deferredEvent = null;
    emit();
    return outcome;
  }, []);

  return { canInstall, promptInstall, isIos, isInstalled };
}

export function dismissInstall() {
  try {
    localStorage.setItem(DISMISSED_KEY, "true");
  } catch {
    // The banner will still close for this visit.
  }
}
