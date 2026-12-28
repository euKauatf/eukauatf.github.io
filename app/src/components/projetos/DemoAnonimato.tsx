import { useState } from "react";
import type { Texto } from "../../data/paginas";
import { useIdioma } from "../../hooks/useIdioma";

const MINIMO = 5;
const MAXIMO_C = 8;

const motivos: Texto[] = [
  ["Dificuldade financeira", "Financial difficulty"],
  ["Mudança de carreira", "Career change"],
  ["Horário incompatível", "Schedule conflict"],
  ["Mudança de cidade", "Moved to another city"],
];

// Dados inventados: quantas pessoas marcaram cada motivo.
const cursoA = [5, 4, 3, 1];
const cursoB = [2, 3, 3, 1];
// No Curso C, cada item é o motivo marcado por uma pessoa.
const respostasC = [2, 0, 2, 1, 0, 3, 2, 0];

const somar = (contagens: number[]) => contagens.reduce((total, n) => total + n, 0);

type Protecao = "visivel" | "poucas" | "comparacao";

/**
 * Esconde os cursos com poucas pessoas. Se o que sobrou permitir descobrir
 * esses cursos pela diferença com o total, esconde também o menor visível.
 */
function proteger(tamanhos: number[]): Protecao[] {
  const protecoes = tamanhos.map((n): Protecao => (n < MINIMO ? "poucas" : "visivel"));

  for (;;) {
    const ocultos = tamanhos.filter((_, i) => protecoes[i] !== "visivel");
    const seguro = ocultos.length === 0 || (ocultos.length > 1 && somar(ocultos) >= MINIMO);
    if (seguro) return protecoes;

    const menorVisivel = Math.min(...tamanhos.filter((_, i) => protecoes[i] === "visivel"));
    protecoes[tamanhos.findIndex((n, i) => n === menorVisivel && protecoes[i] === "visivel")] =
      "comparacao";
  }
}

const explicacoes: Record<Exclude<Protecao, "visivel">, Texto> = {
  poucas: [
    `Menos de ${MINIMO} pessoas responderam. Daria para deduzir quem respondeu o quê.`,
    `Fewer than ${MINIMO} people answered. It would be possible to work out who said what.`,
  ],
  comparacao: [
    "Com este curso e o total à mostra, uma conta de menos revelaria as respostas do Curso C.",
    "With this program and the total on display, a subtraction would reveal the answers from Program C.",
  ],
};

export function DemoAnonimato() {
  const { t } = useIdioma();
  const [pessoasC, setPessoasC] = useState(3);
  const [recorte, setRecorte] = useState(0);

  const cursoC = motivos.map(
    (_, motivo) => respostasC.slice(0, pessoasC).filter((r) => r === motivo).length,
  );
  const cursos = [cursoA, cursoB, cursoC];
  const protecoes: Protecao[] = ["visivel", ...proteger(cursos.map(somar))];
  const recortes = [
    {
      nome: t("Todos os cursos", "All programs"),
      contagens: motivos.map((_, m) => somar(cursos.map((c) => c[m]))),
    },
    { nome: t("Curso A", "Program A"), contagens: cursoA },
    { nome: t("Curso B", "Program B"), contagens: cursoB },
    { nome: t("Curso C", "Program C"), contagens: cursoC },
  ];

  const { nome, contagens } = recortes[recorte];
  const protecao = protecoes[recorte];
  const total = somar(contagens);

  function mudarPessoas(diferenca: number) {
    setPessoasC(Math.min(MAXIMO_C, Math.max(1, pessoasC + diferenca)));
  }

  return (
    <div>
      <div className="dia grid overflow-hidden rounded-xl bg-white text-[#1e293b] lg:grid-cols-[5fr_7fr]">
        <div className="bg-[#eef3fb] p-5 sm:p-8">
          <div
            className="grid gap-2"
            role="group"
            aria-label={t("Escolher o curso", "Choose the program")}
          >
            {recortes.map((item, indice) => (
              <button
                key={item.nome}
                type="button"
                aria-pressed={recorte === indice}
                onClick={() => setRecorte(indice)}
                className="botao flex min-h-12 items-center justify-between gap-3 rounded-lg bg-white px-4 text-left font-semibold aria-pressed:bg-[#0f2b5c] aria-pressed:text-white"
              >
                {item.nome}
                <span className="font-normal">
                  {protecoes[indice] === "visivel" ? t("visível", "visible") : t("oculto", "hidden")}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <p id="pessoas-c">
              {t("Pessoas que responderam no Curso C", "People who answered in Program C")}
            </p>
            <div className="flex shrink-0 items-center" role="group" aria-labelledby="pessoas-c">
              <button
                type="button"
                aria-label={t("Tirar uma pessoa", "Remove one person")}
                aria-disabled={pessoasC === 1}
                onClick={() => mudarPessoas(-1)}
                className="botao size-11 rounded-lg bg-[#0f2b5c] text-xl font-bold text-white aria-disabled:opacity-40"
              >
                −
              </button>
              <output className="w-11 text-center text-xl font-bold">{pessoasC}</output>
              <button
                type="button"
                aria-label={t("Pôr mais uma pessoa", "Add one person")}
                aria-disabled={pessoasC === MAXIMO_C}
                onClick={() => mudarPessoas(1)}
                className="botao size-11 rounded-lg bg-[#0f2b5c] text-xl font-bold text-white aria-disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="min-h-88 p-5 sm:p-8" aria-live="polite">
          <h3 className="text-lg font-bold text-[#0f2b5c]">
            {t("Por que saíram:", "Why they left:")} {nome}
          </h3>
          {protecao === "visivel" ? (
            <ul className="mt-5 grid gap-5">
              {motivos.map((motivo, i) => {
                const fatia = contagens[i] / total;
                return (
                  <li key={motivo[0]}>
                    <p className="flex justify-between gap-3">
                      {t(...motivo)}
                      <strong>{Math.round(fatia * 100)}%</strong>
                    </p>
                    <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-[#e2e8f0]">
                      <div
                        className="barra h-full rounded-full bg-[#0f2b5c]"
                        style={{ transform: `translateX(${(fatia - 1) * 100}%)` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div key={protecao} className="valor-novo mt-5 rounded-lg bg-[#fff4d6] p-5">
              <p className="font-bold">{t("Resultado oculto", "Hidden result")}</p>
              <p className="mt-1 leading-relaxed">{t(...explicacoes[protecao])}</p>
            </div>
          )}
        </div>
      </div>
      <p className="mt-4 text-canela">
        {t(
          "Versão simplificada da regra, com cursos e respostas inventados.",
          "Simplified version of the rule, with made-up programs and answers.",
        )}
      </p>
    </div>
  );
}
