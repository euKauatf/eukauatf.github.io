import { desenharGrao } from "./desenharGrao";

/** A largada não conta: o primeiro quadro costuma demorar em qualquer lugar. */
const LARGADA = 500;

/** O grão vai e volta rolando por uma linha. A mesma função roda na página e no worker. */
export function criarCorrida(tela: HTMLCanvasElement | OffscreenCanvas, escala: number) {
  const pincel = tela.getContext("2d") as
    | CanvasRenderingContext2D
    | OffscreenCanvasRenderingContext2D
    | null;

  function desenhar(segundos: number) {
    if (!pincel) return;
    const largura = tela.width / escala;
    const altura = tela.height / escala;
    const raio = 17;
    const espaco = largura - raio * 2;
    const andou = segundos * 260;
    const volta = andou % (espaco * 2);
    const x = raio + (volta < espaco ? volta : espaco * 2 - volta);

    pincel.setTransform(escala, 0, 0, escala, 0, 0);
    pincel.clearRect(0, 0, largura, altura);
    pincel.fillStyle = "#c9a27f";
    pincel.fillRect(0, altura - 3, largura, 3);
    desenharGrao(
      pincel,
      { x, y: altura - 3 - raio, giro: x / raio, tamanho: 1.2 },
      { grao: "#8a5a3b", risco: "#f5e4d3" },
    );
  }
  desenhar(0);

  /** Corre pelo tempo pedido e devolve a maior pausa entre dois quadros, em ms. */
  const correr = (duracao: number) =>
    new Promise<number>((terminar) => {
      let inicio = 0;
      let anterior = 0;
      let pausa = 0;
      const andar = (agora: number) => {
        inicio ||= agora;
        if (agora - inicio > LARGADA) pausa = Math.max(pausa, agora - anterior);
        anterior = agora;
        desenhar((agora - inicio) / 1000);
        if (agora - inicio < duracao) requestAnimationFrame(andar);
        else terminar(pausa);
      };
      requestAnimationFrame(andar);
    });

  return correr;
}
