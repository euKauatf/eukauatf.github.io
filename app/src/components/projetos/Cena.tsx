import { useCallback, useRef } from "react";
import { cenas, type NomeCena } from "../../data/cenas";
import { useApresentacao } from "../../hooks/useApresentacao";
import { animarCena } from "../../utils/animarCena";

const porcento = (fracao: number) => `${fracao * 100}%`;

/** Quadros gravados do projeto em uso, colocados no lugar exato sobre a tela parada. */
export default function Cena({ nome }: { nome: NomeCena }) {
  const raiz = useRef<HTMLDivElement>(null);
  const cena = cenas[nome];

  const preparar = useCallback(
    async (alvo: Element) => {
      await Promise.all([...alvo.querySelectorAll("img")].map((imagem) => imagem.decode()));
      return animarCena(cena, alvo, alvo.closest("[data-camera]"));
    },
    [cena],
  );
  useApresentacao(raiz, preparar);

  return (
    <div ref={raiz} aria-hidden="true" className="absolute inset-0">
      {cena.recortes.map(({ imagem, area: [x, y, largura, altura], quadros = 1 }, i) => (
        <div
          key={i}
          data-recorte
          className={`absolute overflow-hidden opacity-0 ${imagem ? "" : "bg-black/50"}`}
          style={{
            left: porcento(x),
            top: porcento(y),
            width: porcento(largura),
            height: porcento(altura),
          }}
        >
          {imagem && (
            <img src={imagem} alt="" className="block w-full max-w-none" style={{ height: porcento(quadros) }} />
          )}
        </div>
      ))}
      <div data-ponteiro className="absolute inset-0 opacity-0">
        <span
          data-toque
          className="absolute -top-[2.4%] -left-[1.5%] aspect-square w-[3%] rounded-full bg-terracota opacity-0"
        />
        <svg viewBox="0 0 24 28" className="dia absolute w-[3.6%] min-w-3 overflow-visible">
          <path
            d="M1 1v21l6-5 4 9 4-2-4-8h8z"
            fill="var(--color-cafe)"
            stroke="var(--color-papel)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
