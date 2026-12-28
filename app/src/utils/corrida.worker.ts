import { criarCorrida } from "./corrida";

export type RecadoDaCorrida =
  | { tipo: "tela"; tela: OffscreenCanvas; escala: number }
  | { tipo: "correr"; duracao: number };

let correr: ((duracao: number) => Promise<number>) | undefined;

self.onmessage = async ({ data }: MessageEvent<RecadoDaCorrida>) => {
  if (data.tipo === "tela") correr = criarCorrida(data.tela, data.escala);
  else if (correr) self.postMessage(await correr(data.duracao));
};
