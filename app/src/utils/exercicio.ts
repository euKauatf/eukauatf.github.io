/** O que vai para o worker: o corpo da função e a língua do exercício. */
export interface Enunciado {
  corpo: string;
  ingles: boolean;
}

export interface Resultado {
  nome: string;
  esperado: string;
  passou: boolean;
  /** Por que não passou. */
  motivo: string;
}

/** O que volta do worker: o aviso de que começou e, depois, os resultados ou o erro de escrita. */
export type Resposta = "começou" | { resultados: Resultado[] } | { erro: string };

/** Depois desse tempo, o código é interrompido. Um código certo termina em milésimos. */
export const LIMITE_MS = 2000;
