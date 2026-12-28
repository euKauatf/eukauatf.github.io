import type { Resposta, Resultado } from "./exercicio";

// Roda fora da página: se o código nunca terminar, a página encerra este worker sem travar.
const casos: [nome: string, entrada: number | undefined, esperado: string][] = [
  ["15", 15, "15% de desconto"],
  ["7.5", 7.5, "7.5% de desconto"],
  ["0", 0, "sem desconto"],
  ["undefined", undefined, "desconto não informado"],
];

const mensagem = (erro: unknown) => (erro instanceof Error ? erro.message : String(erro));

function testar(corpo: string): Exclude<Resposta, string> {
  let texto: (desconto?: number) => unknown;
  try {
    texto = new Function("desconto", `"use strict";\n${corpo}\n`) as typeof texto;
  } catch (erro) {
    return { erro: mensagem(erro) };
  }

  const resultados = casos.map(([nome, entrada, esperado]): Resultado => {
    try {
      const veio = texto(entrada);
      const motivo =
        veio === undefined ? "Mas não voltou nada. Faltou um return?" : `Mas veio “${String(veio)}”`;
      return { nome, esperado, passou: veio === esperado, motivo };
    } catch (erro) {
      return { nome, esperado, passou: false, motivo: `Deu erro: ${mensagem(erro)}` };
    }
  });
  return { resultados };
}

// A resposta volta por um canal próprio, que o código da pessoa não alcança
self.onmessage = (evento: MessageEvent<string>) => {
  const [canal] = evento.ports;
  canal.postMessage("começou" satisfies Resposta);
  canal.postMessage(testar(evento.data));
};
