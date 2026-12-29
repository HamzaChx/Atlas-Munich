// ============================================
// Atlas Munich – 8-point Moroccan star (Rub el Hizb) micro-emblem
// ============================================

export function MoroccanStar({
  className = "h-3.5 w-3.5",
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg viewBox="-12 -12 24 24" className={className} aria-hidden="true">
      {filled ? (
        <>
          <rect x="-7" y="-7" width="14" height="14" rx="1" fill="currentColor" />
          <rect
            x="-7"
            y="-7"
            width="14"
            height="14"
            rx="1"
            transform="rotate(45)"
            fill="currentColor"
          />
        </>
      ) : (
        <>
          <rect
            x="-6.5"
            y="-6.5"
            width="13"
            height="13"
            rx="1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <rect
            x="-6.5"
            y="-6.5"
            width="13"
            height="13"
            rx="1"
            transform="rotate(45)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <circle cx="0" cy="0" r="1.8" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
