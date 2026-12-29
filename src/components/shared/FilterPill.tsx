export function FilterPill({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className="atlas-filter">
      {label}
      <span className="font-normal tabular-nums">{count}</span>
    </button>
  );
}
