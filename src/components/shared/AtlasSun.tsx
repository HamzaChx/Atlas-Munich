export function AtlasSun({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M14 16 14.5 0h3L18 16Z" transform={`rotate(${i * 30} 16 16)`} />
      ))}
    </svg>
  );
}
