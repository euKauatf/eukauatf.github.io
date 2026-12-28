import { useEffect, useRef, useState } from "react";
import { encherTanque, type OpcoesDoTanque, type Tanque } from "../../utils/tanque";
import { useIdioma } from "../../hooks/useIdioma";

const INICIAL: OpcoesDoTanque = { tensao: 700, retorno: 22, atrito: 2, porDentro: true };

function Regua({
  rotulo,
  pontas,
  ...resto
}: {
  rotulo: string;
  pontas: [string, string];
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (valor: number) => void;
}) {
  return (
    <label className="block font-semibold">
      {rotulo}
      <input
        type="range"
        {...resto}
        onChange={(evento) => resto.onChange(Number(evento.target.value))}
        className="mt-1 block h-11 w-full cursor-pointer accent-cafe"
      />
      <span className="flex justify-between font-normal text-canela" aria-hidden="true">
        <span>{pontas[0]}</span>
        <span>{pontas[1]}</span>
      </span>
    </label>
  );
}

export function DemoMolas() {
  const { t } = useIdioma();
  const tela = useRef<HTMLCanvasElement>(null);
  const tanque = useRef<Tanque>(null);
  const [opcoes, setOpcoes] = useState(INICIAL);

  useEffect(() => {
    if (!tela.current) return;
    const novo = encherTanque(tela.current, INICIAL);
    tanque.current = novo;

    // O primeiro grão cai sozinho, para mostrar do que se trata
    const vista = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        vista.disconnect();
        novo.jogarGrao();
      },
      { threshold: 0.7 },
    );
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) vista.observe(tela.current);

    return () => {
      vista.disconnect();
      novo.parar();
    };
  }, []);

  function mudar(parte: Partial<OpcoesDoTanque>) {
    const novas = { ...opcoes, ...parte };
    setOpcoes(novas);
    tanque.current?.ajustar(novas);
  }

  return (
    <div className="grid overflow-hidden rounded-xl bg-creme lg:grid-cols-[7fr_5fr]">
      <canvas
        ref={tela}
        role="img"
        aria-label={t(
          "Tanque de café com a superfície dividida em colunas. Um grão que cai faz uma onda se espalhar.",
          "Tank of coffee with its surface split into columns. A falling bean makes a wave spread out.",
        )}
        className="block h-64 w-full touch-pan-y sm:h-80 lg:h-full lg:min-h-96"
      />
      <div className="grid content-start gap-6 p-5 sm:p-8">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label={t("O que mostrar", "What to show")}
        >
          {[
            { nome: t("Por dentro", "Inside view"), porDentro: true },
            { nome: t("Só o café", "Just the coffee"), porDentro: false },
          ].map(({ nome, porDentro }) => (
            <button
              key={nome}
              type="button"
              aria-pressed={opcoes.porDentro === porDentro}
              onClick={() => mudar({ porDentro })}
              className="botao min-h-11 rounded-lg border-2 border-balcao bg-papel px-4 font-semibold aria-pressed:border-cafe aria-pressed:bg-cafe aria-pressed:text-papel"
            >
              {nome}
            </button>
          ))}
        </div>
        <Regua
          rotulo={t("Força das molas", "Spring strength")}
          pontas={[t("Onda lenta", "Slow wave"), t("Onda rápida", "Fast wave")]}
          min={100}
          max={2500}
          step={50}
          value={opcoes.tensao}
          onChange={(tensao) => mudar({ tensao })}
        />
        <Regua
          rotulo={t("Atrito", "Friction")}
          pontas={[t("Café ralo", "Thin coffee"), t("Café grosso", "Thick coffee")]}
          min={1}
          max={9}
          step={0.5}
          value={opcoes.atrito}
          onChange={(atrito) => mudar({ atrito })}
        />
        <button
          type="button"
          onClick={() => tanque.current?.jogarGrao()}
          className="botao min-h-12 rounded-lg bg-cafe px-6 font-semibold text-papel hover:bg-canela sm:justify-self-start"
        >
          {t("Jogar um grão", "Drop a bean")}
        </button>
      </div>
    </div>
  );
}
