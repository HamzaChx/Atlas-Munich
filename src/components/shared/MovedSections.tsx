"use client";

import * as React from "react";
import { useRouter } from "@/i18n/navigation";

/**
 * Old links into an overview ("…/residence-permit-students#renewing-permit")
 * point at a section that is now part of a guide of its own. The hash never
 * reaches the server, so the browser forwards it.
 */
export function MovedSections({ moved }: { moved: Record<string, string> }) {
  const router = useRouter();
  React.useEffect(() => {
    const forward = () => {
      const id = window.location.hash.slice(1);
      if (Object.hasOwn(moved, id)) router.replace(`/guides/${moved[id]}#${id}`);
    };
    forward();
    window.addEventListener("hashchange", forward);
    return () => window.removeEventListener("hashchange", forward);
  }, [moved, router]);
  return null;
}
