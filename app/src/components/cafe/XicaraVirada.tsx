/** Xícara tombada no balcão, com o café derramado. */
export function XicaraVirada({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 150" className={className} aria-hidden="true">
      <path
        className="derrama"
        d="M134 150c4-9 22-12 46-12h96c34 0 58 3 66 12z"
        fill="var(--color-cafezinho)"
      />
      <g transform="rotate(9 138 148)">
        <g className="tomba">
          <path
            d="M84 52c-4-34 40-40 44-4"
            fill="none"
            stroke="var(--color-cafe)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <rect x="38" y="76" width="12" height="46" rx="5" fill="var(--color-cafe)" />
          <path
            d="M138 50v98h-50a42 42 0 0 1-42-42v-14a42 42 0 0 1 42-42z"
            fill="var(--color-cafe)"
          />
          <ellipse
            cx="138"
            cy="99"
            rx="15"
            ry="46"
            fill="var(--color-balcao)"
            stroke="var(--color-cafe)"
            strokeWidth="6"
          />
        </g>
      </g>
    </svg>
  );
}
