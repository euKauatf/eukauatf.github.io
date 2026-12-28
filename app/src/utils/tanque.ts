import { cor } from "./cores";
import { desenharGrao } from "./desenharGrao";
import { agitacao, alturaEm, avancar, criarMolas, empurrar, PASSO, type Ajuste } from "./molas";
import { aoMudarTema } from "./tema";

export interface OpcoesDoTanque extends Ajuste {
  /** Mostra as colunas em vez do líquido pronto. */
  porDentro: boolean;
}

export interface Tanque {
  jogarGrao: () => void;
  ajustar: (opcoes: OpcoesDoTanque) => void;
  parar: () => void;
}

interface Grao {
  x: number;
  y: number;
  vy: number;
  giro: number;
  boiando: boolean;
}

const COLUNA = 20; // largas, para dar para ver uma por uma
const GRAVIDADE = 1500;
const NIVEL = 0.52; // parte da altura ocupada pelo café
const LIMITE_DE_GRAOS = 5;

/** Um tanque de café para mexer, na página que explica o site. */
export function encherTanque(tela: HTMLCanvasElement, inicial: OpcoesDoTanque): Tanque {
  const pincel = tela.getContext("2d");
  if (!pincel) return { jogarGrao() {}, ajustar() {}, parar() {} };

  const lerCores = () => ({
    cafe: cor("espresso"),
    coluna: cor("cafezinho"),
    linha: cor("cafe"),
    grao: cor("balcao"),
    risco: cor("creme"),
  });
  let cores = lerCores();
  const eventos = new AbortController();
  let opcoes = inicial;
  let largura = 0;
  let altura = 0;
  let molas = criarMolas(0);
  let graos: Grao[] = [];
  let quadro = 0;
  let anterior = 0;
  let sobra = 0;
  let vez = 0;

  const superficie = (x: number) => altura * (1 - NIVEL) - alturaEm(molas, x / COLUNA - 0.5);

  function simular() {
    avancar(molas, opcoes);
    for (const grao of graos) {
      if (grao.boiando) {
        const alvo = superficie(grao.x) - 6;
        grao.vy += ((alvo - grao.y) * 160 - grao.vy * 14) * PASSO;
      } else {
        grao.vy += GRAVIDADE * PASSO;
        grao.giro += 5 * PASSO;
        if (grao.y > superficie(grao.x)) {
          grao.boiando = true;
          empurrar(molas, grao.x / COLUNA - 0.5, 1.6, -grao.vy * 0.75);
          grao.vy *= 0.25;
        }
      }
      grao.y += grao.vy * PASSO;
    }
  }

  function desenhar() {
    if (!pincel) return;
    pincel.clearRect(0, 0, largura, altura);

    if (opcoes.porDentro) {
      molas.alturas.forEach((onda, i) => {
        const topo = altura * (1 - NIVEL) - onda;
        pincel.fillStyle = cores.coluna;
        pincel.fillRect(i * COLUNA + 1.5, topo, COLUNA - 3, altura - topo);
      });
    } else {
      pincel.beginPath();
      pincel.moveTo(0, altura);
      for (let x = 0; x <= largura + 4; x += 4) pincel.lineTo(x, superficie(x));
      pincel.lineTo(largura + 4, altura);
      pincel.fillStyle = cores.cafe;
      pincel.fill();
    }

    for (const { x, y, giro } of graos) {
      const inclinacao = Math.atan2(superficie(x + 10) - superficie(x - 10), 20);
      desenharGrao(pincel, { x, y, giro: giro + inclinacao, tamanho: 1.2 }, cores);
    }

    if (opcoes.porDentro) {
      // A linha que liga as molas, com um ponto em cada uma
      pincel.beginPath();
      molas.alturas.forEach((_, i) => pincel.lineTo((i + 0.5) * COLUNA, superficie((i + 0.5) * COLUNA)));
      pincel.strokeStyle = cores.linha;
      pincel.lineWidth = 2;
      pincel.stroke();
      pincel.fillStyle = cores.linha;
      molas.alturas.forEach((_, i) => {
        pincel.beginPath();
        pincel.arc((i + 0.5) * COLUNA, superficie((i + 0.5) * COLUNA), 4, 0, Math.PI * 2);
        pincel.fill();
      });
    }
  }

  function andar(agora: number) {
    sobra = Math.min(sobra + (agora - anterior) / 1000, 0.05);
    anterior = agora;
    for (; sobra >= PASSO; sobra -= PASSO) simular();
    desenhar();
    const parado = agitacao(molas) < 1.5 && graos.every((g) => g.boiando && Math.abs(g.vy) < 1.5);
    quadro = parado ? 0 : requestAnimationFrame(andar);
  }

  function acordar() {
    if (quadro) return;
    anterior = performance.now();
    quadro = requestAnimationFrame(andar);
  }

  const tamanho = new ResizeObserver(() => {
    if (tela.clientWidth === largura && tela.clientHeight === altura) return;
    largura = tela.clientWidth;
    altura = tela.clientHeight;
    const escala = Math.min(devicePixelRatio, 2);
    tela.width = Math.round(largura * escala);
    tela.height = Math.round(altura * escala);
    pincel.setTransform(escala, 0, 0, escala, 0, 0);
    molas = criarMolas(Math.ceil(largura / COLUNA) + 1);
    graos = graos.filter((grao) => grao.x < largura);
    desenhar();
  });
  tamanho.observe(tela);
  const deixarTema = aoMudarTema(() => {
    cores = lerCores();
    desenhar();
  });

  // Passar o mouse ou o dedo na superfície arrasta o café
  let ultimoY = 0;
  tela.addEventListener(
    "pointermove",
    ({ offsetX, offsetY }) => {
      const subiu = Math.max(-30, Math.min(30, ultimoY - offsetY));
      ultimoY = offsetY;
      if (Math.abs(offsetY - superficie(offsetX)) > 60) return;
      empurrar(molas, offsetX / COLUNA - 0.5, 1.5, subiu * 9);
      acordar();
    },
    { signal: eventos.signal, passive: true },
  );
  tela.addEventListener(
    "pointerdown",
    ({ offsetX }) => {
      empurrar(molas, offsetX / COLUNA - 0.5, 1.6, -420);
      acordar();
    },
    { signal: eventos.signal, passive: true },
  );

  return {
    jogarGrao() {
      // Cada grão cai longe do anterior
      const lugar = [0.3, 0.68, 0.46, 0.84, 0.16][vez++ % 5];
      graos.push({ x: largura * lugar, y: -20, vy: 0, giro: vez * 1.3, boiando: false });
      if (graos.length > LIMITE_DE_GRAOS) graos.shift();
      acordar();
    },
    ajustar(novas) {
      opcoes = novas;
      if (!quadro) desenhar();
    },
    parar() {
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      deixarTema();
      eventos.abort();
    },
  };
}
