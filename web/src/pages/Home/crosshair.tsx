interface CrosshairProps {
  className?: string;
}

export function Crosshair({ className }: CrosshairProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="40" />
      <circle cx="50" cy="50" r="24" strokeDasharray="6 8" />
      <line x1="50" y1="2" x2="50" y2="22" />
      <line x1="50" y1="78" x2="50" y2="98" />
      <line x1="2" y1="50" x2="22" y2="50" />
      <line x1="78" y1="50" x2="98" y2="50" />
      <circle cx="50" cy="50" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}
