import { useRef } from "react";
import { useApresentacao } from "../../hooks/useApresentacao";

const RESPOSTAS = [54, 34, 44, 20];
const saida = { duration: 420, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" } as const;

/** O envelope chega, as respostas são contadas e a pesquisa fecha. */
function animar(desenho: Element) {
  const uma = (parte: Element | null, de: Keyframe, delay: number) =>
    new Animation(new KeyframeEffect(parte, [de, {}], { ...saida, delay }));

  return [
    uma(desenho.querySelector("[data-envelope]"), { transform: "translate(-28px, 14px) rotate(-8deg)" }, 0),
    uma(desenho.querySelector("[data-folha]"), { transform: "translate(-34px, 40px) scale(0.9)" }, 260),
    ...[...desenho.querySelectorAll("[data-resposta]")].map((resposta, i) =>
      uma(resposta, { transform: "scaleX(0)" }, 620 + i * 160),
    ),
    uma(desenho.querySelector("[data-pronto]"), { transform: "scale(0)" }, 1400),
  ];
}

/** Envelope e folha de resultados, no traço das outras ilustrações. */
export function Pesquisa({ className }: { className?: string }) {
  const desenho = useRef<SVGSVGElement>(null);
  useApresentacao(desenho, animar);

  return (
    <svg ref={desenho} viewBox="0 0 320 200" className={`pesquisa ${className}`} aria-hidden="true">
      <g data-folha>
        <g stroke="var(--color-balcao)" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
          <rect x="150" y="30" width="116" height="140" rx="8" fill="var(--color-papel)" />
          <path d="M170 56h52" fill="none" />
        </g>
        <g fill="var(--color-canela)">
          {RESPOSTAS.map((largura, i) => (
            <rect key={i} data-resposta x="194" y={78 + i * 22} width={largura} height="12" rx="3" />
          ))}
        </g>
      </g>
      <g
        data-envelope
        stroke="var(--color-balcao)"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <rect x="54" y="86" width="124" height="84" rx="9" fill="var(--color-creme)" />
        <path d="M57 92l59 44l59-44" fill="none" />
      </g>
      <g data-pronto>
        <circle cx="178" cy="86" r="20" fill="var(--color-folha)" />
        <path
          d="M168 86l7 7l13-14"
          fill="none"
          stroke="var(--color-papel)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
