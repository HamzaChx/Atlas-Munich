// ============================================
// Atlas Munich – leaf shapes shared by the guide tree and its cards
// ============================================

/* One leaf, 20px long, stem at the origin, pointing along +x. */
export const BLADE = "M0 0C4-5.5 12-7.5 20 0C12 7.5 4 5.5 0 0Z";

/* A second leaf for the foliage, broader towards a pointed tip, so the
   clumps are not one blade repeated. */
export const OVATE =
  "M0 0C2.5-4 8.5-6.6 14-5C17.6-3.8 19.4-1.6 20 0C19.4 1.6 17.6 3.8 14 5C8.5 6.6 2.5 4 0 0Z";

/** The small leaf mark beside a guide's name. */
export function LeafGlyph({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className={className}>
      <path d="M5 19C5 10.5 10.5 5 19 5C19 13.5 13.5 19 5 19Z" fill="currentColor" />
      <path className="gc-glyph-rib" d="M3.5 20.5L14 10" />
    </svg>
  );
}
