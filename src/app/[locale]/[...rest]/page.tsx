import { notFound } from "next/navigation";

/**
 * Any address no other route claims. Without this, an unknown URL never enters
 * the [locale] segment and Next answers with its own bare, English-only 404
 * instead of not-found.tsx.
 */
export default function UnknownPage() {
  notFound();
}
