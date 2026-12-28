export function Vaso({ className }: { className?: string }) {
  return (
    <svg viewBox="760 176 72 92" className={className} aria-hidden="true">
      <g fill="#5b8c5a">
        <path d="M788 230c-22-6-28-26-20-44c16 8 24 24 20 44z" />
        <path d="M790 230c-4-24 6-44 22-52c8 20 0 42-22 52z" />
        <path d="M790 232c8-16 22-22 36-18c-4 14-18 22-36 18z" />
      </g>
      <path d="M766 228h48l-6 40h-36z" fill="var(--color-terracota)" />
      <rect x="762" y="224" width="56" height="10" rx="3" fill="var(--color-terracota)" />
    </svg>
  );
}
