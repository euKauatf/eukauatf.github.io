import type { Texto } from "../data/paginas";
import type { Enunciado, Resposta, Resultado } from "./exercicio";

// Roda fora da página: se o código nunca terminar, a página encerra este worker sem travar.
const casos: [nome: string, entrada: number | undefined, esperado: Texto][] = [
  ["15", 15, ["15% de desconto", "15% off"]],
  ["7.5", 7.5, ["7.5% de desconto", "7.5% off"]],
  ["0", 0, ["sem desconto", "no discount"]],
  ["undefined", undefined, ["desconto não informado", "discount not provided"]],
];

const mensagem = (erro: unknown) => (erro instanceof Error ? erro.message : String(erro));

function testar({ corpo, ingles }: Enunciado): Exclude<Resposta, string> {
  const t = (pt: string, en: string) => (ingles ? en : pt);
  let texto: (desconto?: number) => unknown;
  try {
    texto = new Function(t("desconto", "discount"), `"use strict";\n${corpo}\n`) as typeof texto;
  } catch (erro) {
    return { erro: mensagem(erro) };
  }

  const resultados = casos.map(([nome, entrada, textos]): Resultado => {
    const esperado = t(...textos);
    try {
      const veio = texto(entrada);
      const motivo =
        veio === undefined
          ? t("Mas não voltou nada. Faltou um return?", "But nothing came back. Missing a return?")
          : `${t("Mas veio", "But it returned")} “${String(veio)}”`;
      return { nome, esperado, passou: veio === esperado, motivo };
    } catch (erro) {
      return { nome, esperado, passou: false, motivo: `${t("Deu erro:", "It threw an error:")} ${mensagem(erro)}` };
    }
  });
  return { resultados };
}

// A resposta volta por um canal próprio, que o código da pessoa não alcança
self.onmessage = (evento: MessageEvent<Enunciado>) => {
  const [canal] = evento.ports;
  canal.postMessage("começou" satisfies Resposta);
  canal.postMessage(testar(evento.data));
};
