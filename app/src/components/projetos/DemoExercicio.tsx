import { useEffect, useRef, useState } from "react";
import type { Texto } from "../../data/paginas";
import { useIdioma } from "../../hooks/useIdioma";
import { LIMITE_MS, type Enunciado, type Resposta, type Resultado } from "../../utils/exercicio";
import { Colorido, EditorCodigo } from "./EditorCodigo";

// Só o corpo da função: a primeira e a última linha ficam fixas em volta do editor.
const prontos: { nome: Texto; codigo: Texto }[] = [
  {
    nome: ["Com o bug", "With the bug"],
    codigo: [
      `  if (!desconto) {
    return 'desconto não informado'
  }
  return \`\${desconto}% de desconto\``,
      `  if (!discount) {
    return 'discount not provided'
  }
  return \`\${discount}% off\``,
    ],
  },
  {
    nome: ["Corrigido", "Fixed"],
    codigo: [
      `  if (desconto === undefined) {
    return 'desconto não informado'
  }
  if (desconto === 0) {
    return 'sem desconto'
  }
  return \`\${desconto}% de desconto\``,
      `  if (discount === undefined) {
    return 'discount not provided'
  }
  if (discount === 0) {
    return 'no discount'
  }
  return \`\${discount}% off\``,
    ],
  },
  {
    nome: ["Laço infinito", "Infinite loop"],
    codigo: [
      `  while (true) {
    // nunca termina
  }`,
      `  while (true) {
    // never ends
  }`,
    ],
  },
];

type Estado =
  | { fase: "parado" | "rodando" | "interrompido" }
  | { fase: "erro"; erro: string }
  | { fase: "pronto"; resultados: Resultado[] };

/** Troque a língua com uma key: o código começa de novo, na língua nova. */
export function DemoExercicio() {
  const { t, ingles } = useIdioma();
  const exemplos = prontos.map((pronto) => ({
    nome: t(...pronto.nome),
    codigo: t(...pronto.codigo),
  }));
  const [codigo, setCodigo] = useState(exemplos[0].codigo);
  /** O que a pessoa escreveu continua guardado quando ela abre um código pronto. */
  const [escrito, setEscrito] = useState<string | null>(null);
  const [estado, setEstado] = useState<Estado>({ fase: "parado" });
  const [mudou, setMudou] = useState(false);
  const encerrar = useRef(() => {});

  useEffect(() => () => encerrar.current(), []);

  const opcoes =
    escrito === null
      ? exemplos
      : [...exemplos, { nome: t("Seu código", "Your code"), codigo: escrito }];
  const proprio = codigo === escrito;

  function escolher(novo: string) {
    encerrar.current();
    setCodigo(novo);
    setEstado({ fase: "parado" });
  }

  function escrever(novo: string) {
    setCodigo(novo);
    setEscrito(exemplos.some((exemplo) => exemplo.codigo === novo) ? null : novo);
    setMudou(true);
    if (estado.fase !== "rodando") return;
    encerrar.current();
    setEstado({ fase: "parado" });
  }

  function rodar() {
    encerrar.current();
    setEstado({ fase: "rodando" });
    setMudou(false);

    const worker = new Worker(new URL("../../utils/exercicio.worker.ts", import.meta.url), {
      type: "module",
    });
    const canal = new MessageChannel();
    let relogio = 0;
    encerrar.current = () => {
      clearTimeout(relogio);
      canal.port1.close();
      worker.terminate();
    };
    function terminar(final: Estado) {
      encerrar.current();
      setEstado(final);
    }

    canal.port1.onmessage = ({ data }: MessageEvent<Resposta>) => {
      // O tempo só conta a partir daqui: baixar o worker não gasta o limite
      if (data === "começou")
        relogio = window.setTimeout(() => terminar({ fase: "interrompido" }), LIMITE_MS);
      else terminar("erro" in data ? { fase: "erro", ...data } : { fase: "pronto", ...data });
    };
    worker.onerror = () => terminar({ fase: "interrompido" });
    worker.postMessage({ corpo: codigo, ingles } satisfies Enunciado, [canal.port2]);
  }

  const rodando = estado.fase === "rodando";
  const passaram =
    estado.fase === "pronto" ? estado.resultados.filter((r) => r.passou).length : 0;

  return (
    <div>
      <div className="grid overflow-hidden rounded-xl bg-[#080f19] text-[#e6ebf5] lg:grid-cols-[7fr_5fr]">
        <div className="flex min-w-0 flex-col p-5 sm:p-8">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={t("Escolher o código", "Choose the code")}
          >
            {opcoes.map((opcao) => (
              <button
                key={opcao.nome}
                type="button"
                aria-pressed={codigo === opcao.codigo}
                onClick={() => escolher(opcao.codigo)}
                className="botao min-h-11 rounded-lg bg-[#1b2940] px-4 font-semibold aria-pressed:bg-[#6cb0ff] aria-pressed:text-[#080f19]"
              >
                {opcao.nome}
              </button>
            ))}
          </div>
          <div className="-mx-3 mt-6 min-h-72 grow rounded-lg border-2 border-[#3c5274] bg-[#0d1726] p-2.5 font-mono leading-7 tracking-tighter focus-within:border-[#6cb0ff] sm:mx-0 sm:p-4 sm:tracking-normal">
            <pre className="font-[inherit] wrap-anywhere whitespace-pre-wrap">
              <Colorido
                texto={t(
                  "function texto(desconto?: number) {",
                  "function label(discount?: number) {",
                )}
              />
            </pre>
            <EditorCodigo
              rotulo={t(
                "Código da função texto. Escreva a sua correção.",
                "Code of the label function. Write your fix.",
              )}
              valor={codigo}
              aoMudar={escrever}
              aoRodar={rodar}
            />
            <pre className="font-[inherit]">{"}"}</pre>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              aria-disabled={rodando}
              onClick={() => !rodando && rodar()}
              className="botao min-h-12 rounded-lg bg-[#00d492] px-6 font-semibold text-[#080f19] hover:bg-[#5ee9b5] aria-disabled:opacity-60"
            >
              {t("Rodar os testes", "Run the tests")}
            </button>
            <p className="hidden text-[#b6c2d6] pointer-fine:block">
              {t("ou Ctrl + Enter no editor", "or Ctrl + Enter in the editor")}
            </p>
          </div>
        </div>

        <div className="min-h-80 min-w-0 bg-[#131e30] p-5 sm:p-8" aria-live="polite">
          {mudou && estado.fase !== "parado" && (
            <p className="mb-4 text-[#b6c2d6]">
              {t(
                "O código mudou. Rode os testes de novo.",
                "The code changed. Run the tests again.",
              )}
            </p>
          )}

          {estado.fase === "parado" && (
            <p className="leading-relaxed text-[#b6c2d6]">
              {t("O resultado dos testes aparece aqui.", "The test results show up here.")}
            </p>
          )}

          {rodando && (
            <>
              <p className="font-bold">{t("Rodando…", "Running…")}</p>
              {/* Só aparece quando o código demora */}
              <div className="entra" style={{ animationDelay: "400ms" }}>
                <p className="mt-2 leading-relaxed text-[#b6c2d6]">
                  {t(
                    "Está demorando, mas a página continua funcionando. Pode rolar e clicar.",
                    "It's taking a while, but the page still works. Go ahead and scroll or click.",
                  )}
                </p>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#2a3a55]">
                  <div
                    className="relogio h-full rounded-full bg-[#6cb0ff]"
                    style={{ animationDuration: `${LIMITE_MS}ms` }}
                  />
                </div>
              </div>
            </>
          )}

          {estado.fase === "interrompido" && (
            <>
              <p className="font-bold">
                {t("Interrompido depois de", "Stopped after")} {LIMITE_MS / 1000}{" "}
                {t("segundos", "seconds")}
              </p>
              <p className="mt-2 leading-relaxed text-[#b6c2d6]">
                {t(
                  "O código roda separado da página. Quando passa do limite, só ele é encerrado.",
                  "The code runs separately from the page. When it goes over the limit, only the code is stopped.",
                )}
              </p>
            </>
          )}

          {estado.fase === "erro" && (
            <>
              <p className="font-bold">{t("O código não chegou a rodar", "The code didn't run")}</p>
              <p className="mt-2 leading-relaxed text-[#b6c2d6]">
                {t(
                  "Tem algo fora do lugar na escrita. Confira parênteses, chaves e aspas. Aqui dentro vale só JavaScript, sem tipos.",
                  "Something is out of place in the syntax. Check parentheses, braces and quotes. Only JavaScript works in here, without types.",
                )}
              </p>
              <p className="mt-4 font-mono text-[0.9375rem] wrap-anywhere text-[#ffb3b9]" lang="en">
                {estado.erro}
              </p>
            </>
          )}

          {estado.fase === "pronto" && (
            <>
              <p className="font-bold">
                {passaram} {t("de", "of")} {estado.resultados.length}{" "}
                {t("testes passaram", "tests passed")}
              </p>
              {proprio && passaram === estado.resultados.length && (
                <p className="chega mt-3 rounded-lg bg-[#00d492] px-4 py-3 font-semibold text-[#080f19]">
                  {t("Resolvido! Você achou o bug.", "Solved! You found the bug.")}
                </p>
              )}
              <ul className="mt-5 grid gap-4">
                {estado.resultados.map(({ nome, esperado, passou: ok, motivo }, i) => {
                  return (
                    <li
                      key={nome}
                      className="entra flex gap-3"
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <span
                        aria-hidden="true"
                        className={`font-bold ${ok ? "text-[#00d492]" : "text-[#ff9aa2]"}`}
                      >
                        {ok ? "✓" : "✗"}
                      </span>
                      <div className="min-w-0">
                        <p>
                          <span className="sr-only">{ok ? t("Passou: ", "Passed: ") : t("Falhou: ", "Failed: ")}</span>
                          <code className="font-mono text-[0.9375rem]">{nome}</code>{" "}
                          {t("vira", "becomes")} “{esperado}”
                        </p>
                        {!ok && <p className="mt-1 wrap-anywhere text-[#ffb3b9]">{motivo}</p>}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </div>
      <p className="mt-4 max-w-[44rem] text-canela">
        {t(
          "Exercício do próprio curso, encurtado. O que você escrever roda só no seu navegador. No Estugram, o compilador do TypeScript também confere os tipos.",
          "An exercise from the course itself, shortened and translated. What you write runs only in your browser. In Estugram, the TypeScript compiler also checks the types.",
        )}
      </p>
    </div>
  );
}
