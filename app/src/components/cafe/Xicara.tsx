export function Xicara({ className }: { className?: string }) {
  return (
    <svg
      viewBox="612 104 144 164"
      // O vapor sobe um pouco além da borda
      className={`overflow-visible ${className ?? ""}`}
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="var(--color-balcao)"
        strokeWidth="6"
        strokeLinecap="round"
      >
        <path className="vapor" d="M668 108c-9 0-12 5-12 12v6c0 6-3 9-8 9c5 0 8 3 8 9v6c0 7 3 12 12 12" />
        <path className="vapor" d="M692 108c9 0 12 5 12 12v6c0 6 3 9 8 9c-5 0-8 3-8 9v6c0 7-3 12-12 12" />
      </g>
      <path
        d="M724 190h9a17 17 0 0 1 0 34h-13"
        fill="none"
        stroke="var(--color-cafe)"
        strokeWidth="8"
      />
      <path
        d="M630 178h98v36a36 36 0 0 1-36 36h-26a36 36 0 0 1-36-36z"
        fill="var(--color-cafe)"
      />
      <rect x="616" y="256" width="126" height="12" rx="6" fill="var(--color-cafe)" />
    </svg>
  );
}
