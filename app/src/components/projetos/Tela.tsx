import { lazy, Suspense, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import type { NomeCena } from "../../data/cenas";
import type { Rota } from "../../data/paginas";
import { LinkProjeto } from "./LinkProjeto";

const Cena = lazy(() => import("./Cena"));
const INCLINACAO = 7;

interface Props {
  rota: Rota;
  /** Uso gravado do projeto, que toca por cima da tela parada. */
  cena?: NomeCena;
  className: string;
  children: ReactNode;
}

/** A tela de um projeto: inclina com o mouse e mostra o projeto em uso. */
export function Tela({ rota, cena, className, children }: Props) {
  const tela = useRef<HTMLDivElement>(null);
  const [apareceu, setApareceu] = useState(false);

  // Os quadros só são baixados quando a tela aparece
  useEffect(() => {
    if (!tela.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vista = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) return;
      setApareceu(true);
      vista.disconnect();
    });
    vista.observe(tela.current);
    return () => vista.disconnect();
  }, []);

  function inclinar({ pointerType, clientX, clientY, currentTarget }: PointerEvent<HTMLElement>) {
    if (pointerType !== "mouse" || !apareceu || !tela.current) return;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    tela.current.style.transform = `perspective(900px) rotateX(${-y * INCLINACAO}deg) rotateY(${x * INCLINACAO}deg) scale(1.02)`;
  }

  function endireitar() {
    if (tela.current) tela.current.style.transform = "";
  }

  return (
    // O link com texto, ao lado, já atende o teclado; este é a área grande para o mouse
    <LinkProjeto rota={rota} tabIndex={-1} className="block" onPointerMove={inclinar} onPointerLeave={endireitar}>
      <div ref={tela} className={`inclina overflow-hidden ${className}`}>
        <div data-tela className="relative overflow-hidden">
          <div className="afasta">
            <div data-camera className="relative origin-top-left">
              {children}
              {cena && apareceu && (
                <Suspense>
                  <Cena nome={cena} />
                </Suspense>
              )}
            </div>
          </div>
        </div>
      </div>
    </LinkProjeto>
  );
}
