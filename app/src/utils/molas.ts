/**
 * Superfície de um líquido feita de colunas. Cada coluna é uma mola: quer voltar ao lugar e
 * puxa as vizinhas. Por isso, um toque em um ponto vira onda e se espalha para os lados.
 */
export interface Molas {
  alturas: Float32Array;
  velocidades: Float32Array;
}

export interface Ajuste {
  /** Quanto uma coluna puxa a outra. */
  tensao: number;
  /** Quanto a superfície quer voltar a ficar plana. */
  retorno: number;
  atrito: number;
}

/** Segundos por passo da simulação. */
export const PASSO = 1 / 120;

export const criarMolas = (quantas: number): Molas => ({
  alturas: new Float32Array(quantas),
  velocidades: new Float32Array(quantas),
});

/** Avança um passo. "entrada" soma uma força própria em cada coluna. */
export function avancar(
  { alturas, velocidades }: Molas,
  { tensao, retorno, atrito }: Ajuste,
  entrada?: (coluna: number) => number,
) {
  const ultima = alturas.length - 1;
  for (let i = 0; i <= ultima; i++) {
    const vizinhas = alturas[Math.max(0, i - 1)] + alturas[Math.min(ultima, i + 1)];
    velocidades[i] +=
      ((vizinhas - 2 * alturas[i]) * tensao -
        alturas[i] * retorno -
        velocidades[i] * atrito +
        (entrada?.(i) ?? 0)) *
      PASSO;
  }
  for (let i = 0; i <= ultima; i++) alturas[i] += velocidades[i] * PASSO;
}

/** Empurra as colunas em volta do centro. As medidas são em colunas. */
export function empurrar({ velocidades }: Molas, centro: number, raio: number, forca: number) {
  const de = Math.max(0, Math.floor(centro - raio * 2));
  const ate = Math.min(velocidades.length - 1, Math.ceil(centro + raio * 2));
  for (let i = de; i <= ate; i++) velocidades[i] += forca * Math.exp(-(((i - centro) / raio) ** 2));
}

/** Altura da onda entre duas colunas. */
export function alturaEm({ alturas }: Molas, posicao: number) {
  const dentro = Math.min(alturas.length - 1.001, Math.max(0, posicao));
  const i = Math.floor(dentro);
  return alturas[i] + (alturas[i + 1] - alturas[i]) * (dentro - i);
}

/** A maior velocidade da superfície. Perto de zero, o líquido assentou. */
export function agitacao({ velocidades }: Molas) {
  let maior = 0;
  for (const velocidade of velocidades) maior = Math.max(maior, Math.abs(velocidade));
  return maior;
}
