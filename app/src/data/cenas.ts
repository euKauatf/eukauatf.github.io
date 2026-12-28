import cepDestino from "@/assets/images/cenas/otaviano-cep-destino.webp";
import cepOrigem from "@/assets/images/cenas/otaviano-cep-origem.webp";
import cubagem from "@/assets/images/cenas/otaviano-cubagem.webp";
import peso from "@/assets/images/cenas/otaviano-peso.webp";
import valor from "@/assets/images/cenas/otaviano-valor.webp";
import volumes from "@/assets/images/cenas/otaviano-volumes.webp";
import sigmeAviso from "@/assets/images/cenas/sigme-aviso.webp";
import sigmeBotoes from "@/assets/images/cenas/sigme-botoes.webp";
import sigmeConfirmar from "@/assets/images/cenas/sigme-confirmar.webp";
import kauaffeComanda from "@/assets/images/cenas/kauaffe-comanda.webp";
import kauaffeItem1 from "@/assets/images/cenas/kauaffe-item1.webp";
import kauaffeItem2 from "@/assets/images/cenas/kauaffe-item2.webp";
import kauaffePedido from "@/assets/images/cenas/kauaffe-pedido.webp";
import estugramCodigo from "@/assets/images/cenas/estugram-codigo.webp";
import estugramResultado from "@/assets/images/cenas/estugram-resultado.webp";

/** Uma parte da tela que muda. Posições em fração da tela; tempos em milissegundos. */
interface Recorte {
  /** Quadros empilhados de cima para baixo. Sem imagem, só escurece a área. */
  imagem?: string;
  area: [x: number, y: number, largura: number, altura: number];
  quadros?: number;
  trocas?: [quando: number, quadro: number][];
  de: number;
  ate: number;
}

export interface Cena {
  duracao: number;
  recortes: Recorte[];
  ponteiro: { x: number; y: number; chega: number; sai: number; clica?: number }[];
  /** Aproximações da câmera, usadas só quando a tela aparece pequena. */
  planos?: { x: number; y: number; zoom: number; chega: number; sai: number }[];
}

export type NomeCena = "otaviano" | "sigme" | "estugram" | "kauaffe";

/** Um campo do formulário: vazio até a vez dele, depois letra por letra. */
function campo(
  imagem: string,
  [x, y]: [x: number, y: number],
  quadros: number,
  comeca: number,
): Recorte {
  const LETRA = 75;
  const trocas = Array.from({ length: quadros - 1 }, (_, i): [number, number] => [
    comeca + i * LETRA,
    i + 1,
  ]);
  return {
    imagem,
    area: [x, y, 0.3518, 0.0814],
    quadros,
    trocas,
    de: 0,
    ate: comeca + quadros * LETRA + 250,
  };
}

// Gravadas nos próprios projetos, com dados de exemplo. Nenhuma passa de 5 segundos.
export const cenas: Record<NomeCena, Cena> = {
  otaviano: {
    duracao: 4900,
    recortes: [
      campo(cepOrigem, [0.1409, 0.343], 9, 700),
      campo(cepDestino, [0.5073, 0.343], 9, 1650),
      campo(peso, [0.1409, 0.6962], 4, 2600),
      campo(cubagem, [0.5073, 0.6962], 2, 3100),
      campo(volumes, [0.1409, 0.8358], 3, 3500),
      campo(valor, [0.5073, 0.8358], 8, 3950),
    ],
    ponteiro: [
      { x: 0.24, y: 0.385, chega: 500, clica: 600, sai: 1200 },
      { x: 0.61, y: 0.385, chega: 1500, clica: 1560, sai: 2150 },
      { x: 0.24, y: 0.738, chega: 2450, clica: 2510, sai: 2750 },
      { x: 0.61, y: 0.738, chega: 2980, clica: 3020, sai: 3130 },
      { x: 0.24, y: 0.878, chega: 3380, clica: 3420, sai: 3600 },
      { x: 0.61, y: 0.878, chega: 3830, clica: 3870, sai: 4450 },
    ],
    planos: [
      { x: 0.5, y: 0.35, zoom: 1.35, chega: 500, sai: 2150 },
      { x: 0.5, y: 0.8, zoom: 1.35, chega: 2550, sai: 4500 },
    ],
  },
  sigme: {
    duracao: 4900,
    recortes: [
      { imagem: sigmeBotoes, area: [0.2406, 0.8638, 0.2062, 0.066], de: 3000, ate: 4900 },
      { area: [0, 0, 1, 1], de: 900, ate: 3250 },
      { imagem: sigmeConfirmar, area: [0.3234, 0.3604, 0.3531, 0.2806], de: 900, ate: 2150 },
      { imagem: sigmeAviso, area: [0.3234, 0.3631, 0.3531, 0.2751], de: 2000, ate: 3250 },
    ],
    ponteiro: [
      { x: 0.3438, y: 0.8968, chega: 700, clica: 820, sai: 1150 },
      { x: 0.6181, y: 0.577, chega: 1700, clica: 1880, sai: 2450 },
      { x: 0.636, y: 0.5743, chega: 2800, clica: 2980, sai: 3300 },
      { x: 0.46, y: 0.95, chega: 3800, sai: 4300 },
    ],
    planos: [
      { x: 0.35, y: 0.9, zoom: 1.8, chega: 600, sai: 950 },
      { x: 0.5, y: 0.5, zoom: 2, chega: 1500, sai: 3050 },
      { x: 0.35, y: 0.9, zoom: 1.8, chega: 3550, sai: 4500 },
    ],
  },
  estugram: {
    duracao: 5000,
    recortes: [
      {
        imagem: estugramCodigo,
        area: [0.0585, 0.2182, 0.7799, 0.2049],
        quadros: 9,
        trocas: [2350, 2450, 2560, 2680, 2850, 2970, 3090, 3220].map((em, i) => [em, i + 1]),
        de: 0,
        ate: 5000,
      },
      {
        imagem: estugramResultado,
        area: [0, 0.4454, 1, 0.5546],
        quadros: 3,
        trocas: [
          [1000, 1],
          [4050, 2],
        ],
        de: 0,
        ate: 5000,
      },
    ],
    ponteiro: [
      { x: 0.8902, y: 0.0468, chega: 650, clica: 780, sai: 1100 },
      { x: 0.42, y: 0.25, chega: 1900, sai: 3300 },
      { x: 0.8902, y: 0.0468, chega: 3750, clica: 3860, sai: 4500 },
    ],
    planos: [
      { x: 0.5, y: 0.5, zoom: 1, chega: 100, sai: 1050 },
      { x: 0.36, y: 0.55, zoom: 1.32, chega: 1600, sai: 3250 },
      { x: 0.5, y: 0.5, zoom: 1, chega: 3650, sai: 4900 },
    ],
  },
  kauaffe: {
    duracao: 5000,
    recortes: [
      { imagem: kauaffeItem1, area: [0.35, 0.1, 0.1625, 0.5525], de: 800, ate: 3000 },
      { imagem: kauaffeItem2, area: [0.5125, 0.1, 0.1625, 0.5525], de: 1450, ate: 3000 },
      {
        imagem: kauaffeComanda,
        area: [0.7016, 0, 0.2844, 1],
        quadros: 2,
        trocas: [[1450, 1]],
        de: 800,
        ate: 3000,
      },
      {
        imagem: kauaffePedido,
        area: [0, 0, 1, 1],
        quadros: 2,
        trocas: [[3900, 1]],
        de: 2600,
        ate: 5000,
      },
    ],
    ponteiro: [
      { x: 0.3921, y: 0.6221, chega: 600, clica: 740, sai: 880 },
      { x: 0.5546, y: 0.6221, chega: 1250, clica: 1390, sai: 1550 },
      { x: 0.8438, y: 0.6963, chega: 2300, clica: 2460, sai: 2750 },
    ],
    planos: [
      { x: 0.48, y: 0.45, zoom: 1.7, chega: 500, sai: 1550 },
      { x: 0.84, y: 0.52, zoom: 1.7, chega: 2100, sai: 2600 },
      { x: 0.33, y: 0.4, zoom: 1.5, chega: 3300, sai: 4600 },
    ],
  },
};
