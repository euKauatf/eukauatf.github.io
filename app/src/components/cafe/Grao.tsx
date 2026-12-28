export function Grao({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 32" className={className} aria-hidden="true">
      <ellipse cx="12" cy="16" rx="10" ry="14" fill="var(--color-balcao)" />
      <path
        d="M12 3c5 6-5 18 0 26"
        fill="none"
        stroke="var(--color-creme)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
