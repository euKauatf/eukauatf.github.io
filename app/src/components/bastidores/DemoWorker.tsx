import { useEffect, useRef, useState } from "react";
import { criarCorrida } from "../../utils/corrida";
import type { RecadoDaCorrida } from "../../utils/corrida.worker";
import { useIdioma } from "../../hooks/useIdioma";

const DURACAO = 3600;
const ESPERA = 1000;
const TRAVA = 1000;

type Correr = (duracao: number) => Promise<number>;

function novaTela(recipiente: HTMLElement, escala: number) {
  const tela = document.createElement("canvas");
  tela.className = "block size-full";
  tela.width = Math.round(recipiente.clientWidth * escala);
  tela.height = Math.round(recipiente.clientHeight * escala);
  recipiente.append(tela);
  return tela;
}

/** Ocupa a página de propósito: nada nela anda até isto terminar. */
function travar(ms: number) {
  const fim = performance.now() + ms;
  while (performance.now() < fim);
}

const segundos = (ms: number, codigo: string) =>
  `${(ms / 1000).toLocaleString(codigo, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} s`;

export function DemoWorker() {
  const { t, codigo } = useIdioma();
  const naPagina = useRef<HTMLDivElement>(null);
  const noWorker = useRef<HTMLDivElement>(null);
  const corridas = useRef<Correr[]>([]);
  const relogio = useRef(0);
  const [correndo, setCorrendo] = useState(false);
  const [pausas, setPausas] = useState<number[] | null>(null);

  useEffect(() => {
    const [esquerda, direita] = [naPagina.current, noWorker.current];
    if (!esquerda || !direita) return;
    const escala = Math.min(devicePixelRatio, 2);

    const telas = [novaTela(esquerda, escala)];
    corridas.current = [criarCorrida(telas[0], escala)];
    let worker: Worker | undefined;

    if ("transferControlToOffscreen" in telas[0]) {
      const outra = novaTela(direita, escala);
      telas.push(outra);
      const novo = new Worker(new URL("../../utils/corrida.worker.ts", import.meta.url), {
        type: "module",
      });
      worker = novo;
      const enviar = (recado: RecadoDaCorrida, levar: Transferable[] = []) =>
        novo.postMessage(recado, levar);
      const tela = outra.transferControlToOffscreen();
      enviar({ tipo: "tela", tela, escala }, [tela]);
      corridas.current.push(
        (duracao) =>
          new Promise((terminar) => {
            novo.onmessage = ({ data }: MessageEvent<number>) => terminar(data);
            enviar({ tipo: "correr", duracao });
          }),
      );
    }

    return () => {
      clearTimeout(relogio.current);
      worker?.terminate();
      for (const tela of telas) tela.remove();
    };
  }, []);

  async function comparar() {
    if (correndo) return;
    setCorrendo(true);
    setPausas(null);
    relogio.current = window.setTimeout(() => travar(TRAVA), ESPERA);
    setPausas(await Promise.all(corridas.current.map((correr) => correr(DURACAO))));
    setCorrendo(false);
  }

  const pistas = [
    { nome: t("Na página", "On the page"), ref: naPagina },
    { nome: t("No Web Worker", "In the Web Worker"), ref: noWorker },
  ];

  return (
    <div className="rounded-xl bg-papel p-5 sm:p-8">
      <div className="grid gap-x-14 gap-y-8 sm:grid-cols-2">
        {pistas.map(({ nome, ref }, i) => (
          <div key={nome}>
            <p className="font-semibold">{nome}</p>
            <div ref={ref} aria-hidden="true" className="mt-3 h-14" />
            <p className="mt-3 min-h-7 text-canela">
              {pausas?.[i] !== undefined && (
                <>
                  {t("Maior pausa:", "Longest pause:")}{" "}
                  <strong className="text-cafe">{segundos(pausas[i], codigo)}</strong>
                </>
              )}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="button"
          aria-disabled={correndo}
          onClick={comparar}
          className="botao min-h-12 rounded-lg bg-cafe px-6 font-semibold text-papel hover:bg-canela aria-disabled:opacity-70"
        >
          {t("Travar a página por 1 segundo", "Freeze the page for 1 second")}
        </button>
        <p aria-live="polite" className="text-canela">
          {correndo && t("Olhe os dois grãos.", "Watch both beans.")}
          {pausas && pausas.length > 1 && t(
            "Só o grão da página parou.",
            "Only the bean on the page stopped.",
          )}
          {pausas?.length === 1 && t(
            "Este navegador não desenha em um Worker.",
            "This browser can't draw in a Worker.",
          )}
        </p>
      </div>
    </div>
  );
}
