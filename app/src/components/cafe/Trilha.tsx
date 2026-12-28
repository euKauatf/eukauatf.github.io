import { useEffect, useRef, type ReactNode } from "react";
import { tracarCaminho, type Caminho } from "../../utils/trilha";

/** Um grão escorre do balcão e desce a página rolando, com um fio de café atrás dele. */
export function Trilha({ children }: { children: ReactNode }) {
  const area = useRef<HTMLDivElement>(null);
  const linha = useRef<SVGPathElement>(null);
  const grao = useRef<SVGGElement>(null);

  useEffect(() => {
    const [pagina, fio, bola] = [area.current, linha.current, grao.current];
    if (!pagina || !fio || !bola) return;

    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let caminho: Caminho | null = null;
    let atual = 0;
    let quadro = 0;
    let anterior = 0;

    const desenhar = () => {
      if (!caminho) return;
      const { x, y } = caminho.noPonto(atual);
      const tamanho = pagina.clientWidth < 1024 ? 0.52 : 1;
      // Rola sem escorregar: a volta acompanha a distância
      const giro = (atual / (12 * tamanho)) * (180 / Math.PI);
      bola.setAttribute("transform", `translate(${x} ${y}) rotate(${giro}) scale(${tamanho})`);
      bola.style.opacity = atual > 1 ? "1" : "0";
      fio.style.strokeDashoffset = String(caminho.comprimento - atual);
    };

    /** O grão fica pouco abaixo do meio da tela e, no fim da página, chega ao botão. */
    const destino = () => {
      if (!caminho) return 0;
      if (parado) return caminho.comprimento;
      const tela = innerHeight;
      const topo = pagina.getBoundingClientRect().top + scrollY;
      const ultima = document.documentElement.scrollHeight - tela;
      const chegando = Math.min(1, Math.max(0, (scrollY - (ultima - tela)) / tela));
      const foco = tela * 0.62;
      const altura = foco + (topo + caminho.fimY + 2 - ultima - foco) * chegando;
      return caminho.naAltura(scrollY + altura - topo);
    };

    const andar = (agora: number) => {
      const falta = destino() - atual;
      const tempo = Math.min((agora - anterior) / 1000, 0.05);
      anterior = agora;
      atual += falta * (1 - Math.exp(-tempo * 9));
      const chegou = Math.abs(falta) < 0.5;
      if (chegou) atual += falta;
      desenhar();
      quadro = chegou ? 0 : requestAnimationFrame(andar);
    };
    const acordar = () => {
      if (quadro) return;
      anterior = performance.now();
      quadro = requestAnimationFrame(andar);
    };

    const medir = () => {
      caminho = tracarCaminho(pagina, fio);
      if (!caminho) return;
      fio.style.strokeDasharray = String(caminho.comprimento);
      atual = destino();
      desenhar();
    };

    const tamanho = new ResizeObserver(medir);
    tamanho.observe(pagina);
    if (!parado) addEventListener("scroll", acordar, { passive: true });

    return () => {
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      removeEventListener("scroll", acordar);
    };
  }, []);

  return (
    <div ref={area} className="trilha relative isolate">
      {children}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
        <path ref={linha} fill="none" stroke="var(--color-fio)" strokeWidth="3" strokeLinecap="round" />
        <g ref={grao} style={{ opacity: 0 }}>
          <ellipse rx="10" ry="14" fill="var(--color-balcao)" />
          <path
            d="M0-13c5 6-5 18 0 26"
            fill="none"
            stroke="var(--color-creme)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
