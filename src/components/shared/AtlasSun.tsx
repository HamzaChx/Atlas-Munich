/** Moroccan 8-pointed Zellige star (Rub el Hizb) emblem for Atlas helpers. */
export function AtlasSun({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-14 -14 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="-8" y="-8" width="16" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.9" />
      <rect
        x="-8"
        y="-8"
        width="16"
        height="16"
        rx="1.5"
        transform="rotate(45)"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <rect
        x="-3"
        y="-3"
        width="6"
        height="6"
        rx="0.8"
        transform="rotate(45)"
        fill="currentColor"
      />
    </svg>
  );
}
