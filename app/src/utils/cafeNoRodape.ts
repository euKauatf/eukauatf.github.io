import { cor } from "./cores";
import { desenharGrao } from "./desenharGrao";
import { agitacao, alturaEm, avancar, criarMolas, empurrar, PASSO, type Ajuste } from "./molas";
import { aoMudarTema } from "./tema";

/** O café que sobe acima do rodapé, com a superfície feita de molas (veja molas.ts). */
const COLUNA = 8; // largura de cada coluna, em px
const AJUSTE: Ajuste = { tensao: 900, retorno: 14, atrito: 2.8 };
const CHEIO = 0.5; // parte da área ocupada quando a página termina
const GRAVIDADE = 900;

interface Grao {
  x: number;
  vx: number;
  tamanho: number;
  /** Como o grão está deitado, em radianos. */
  pose: number;
}

interface Gota {
  x: number;
  y: number;
  vx: number;
  vy: number;
  raio: number;
}

export function encherRodape(tela: HTMLCanvasElement, rodape: HTMLElement): () => void {
  const pincel = tela.getContext("2d");
  if (!pincel) return () => {};

  const lerCores = () => ({
    cafe: cor("espresso"),
    fundo: cor("cafezinho"),
    grao: cor("balcao"),
    risco: cor("creme"),
  });
  let cores = lerCores();
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const eventos = new AbortController();

  let largura = 0;
  let altura = 0;
  let molas = criarMolas(0);
  let graos: Grao[] = [];
  let gotas: Gota[] = [];
  let nivel = 0;
  let subida = 0;
  let fase = 0;
  let sobra = 0;
  let quadro = 0;
  let anterior = 0;

  /** De 0, quando o rodapé começa a aparecer, a 1, no fim da página. */
  const alvo = () => {
    if (parado) return altura * CHEIO;
    const falta = document.documentElement.scrollHeight - innerHeight - scrollY;
    const percurso = rodape.offsetHeight + altura * 0.6;
    return altura * CHEIO * Math.min(1, Math.max(0, 1 - falta / percurso));
  };

  /** Ondulação de base: só anda enquanto o café está em movimento. */
  const ondulacao = (x: number, atraso = 0) =>
    (Math.sin(x * 0.011 + fase + atraso) * 4 + Math.sin(x * 0.023 - fase * 1.4 + atraso) * 2.5) *
    Math.min(1, nivel / 40);

  const superficie = (x: number) => altura - nivel - ondulacao(x) - alturaEm(molas, x / COLUNA);

  /** As medidas são em px. */
  const mexer = (x: number, forca: number, alcance: number) =>
    empurrar(molas, x / COLUNA, alcance / COLUNA, forca);

  function respingar(x: number, forca: number) {
    const quantas = Math.min(7, Math.round(forca / 45));
    for (let i = 0; i < quantas && gotas.length < 40; i++) {
      const lado = (i / Math.max(1, quantas - 1) - 0.5) * 2;
      gotas.push({
        x: x + lado * 8,
        y: superficie(x) - 2,
        vx: lado * (50 + Math.random() * 50),
        vy: -(130 + Math.random() * 130),
        raio: 2 + Math.random() * 2.5,
      });
    }
  }

  function simular() {
    const dt = PASSO;
    const puxao = (alvo() - nivel) * 26 - subida * 8.5;
    subida += puxao * dt;
    nivel = Math.max(0, nivel + subida * dt);
    fase += dt * Math.min(1.6, Math.abs(subida) * 0.02 + agitacao(molas) * 0.05);

    // Ao subir, o café entra desigual e chacoalha
    avancar(
      molas,
      AJUSTE,
      (i) => subida * 0.9 * (Math.sin(i * 0.09 + fase * 3) + Math.sin(i * 0.037 - fase * 2)),
    );

    for (const grao of graos) {
      const inclinacao = (superficie(grao.x + 14) - superficie(grao.x - 14)) / 28;
      grao.vx += (inclinacao * 220 - grao.vx * 1.6) * dt;
      grao.x += grao.vx * dt;
      if (grao.x < 24 || grao.x > largura - 24) {
        grao.x = Math.min(largura - 24, Math.max(24, grao.x));
        grao.vx *= -0.5;
      }
      grao.pose += (grao.vx / 26) * dt;
    }

    gotas = gotas.filter((gota) => {
      gota.vy += GRAVIDADE * dt;
      gota.x += gota.vx * dt;
      gota.y += gota.vy * dt;
      if (gota.vy < 0 || gota.y < superficie(gota.x)) return true;
      mexer(gota.x, -gota.raio * 7, 10);
      return false;
    });
  }

  function camada(topo: (x: number) => number, preenchimento: string) {
    if (!pincel) return;
    pincel.beginPath();
    pincel.moveTo(0, altura + 1);
    for (let x = 0; x <= largura + COLUNA; x += COLUNA) pincel.lineTo(x, topo(x));
    pincel.lineTo(largura + COLUNA, altura + 1);
    pincel.fillStyle = preenchimento;
    pincel.fill();
  }

  function desenhar() {
    if (!pincel) return;
    pincel.clearRect(0, 0, largura, altura);
    if (nivel < 0.5) return;

    const espessura = Math.min(9, nivel / 5);
    camada((x) => superficie(x) - espessura + ondulacao(x) - ondulacao(x, 1.9), cores.fundo);

    for (const { x, tamanho, pose } of graos) {
      const inclinacao = Math.atan2(superficie(x + 12) - superficie(x - 12), 24);
      const y = superficie(x) - 7 * tamanho + Math.max(0, 24 - nivel);
      desenharGrao(pincel, { x, y, giro: inclinacao + pose, tamanho }, cores);
    }

    camada(superficie, cores.cafe);
    pincel.fillStyle = cores.cafe;
    for (const { x, y, raio } of gotas) {
      pincel.beginPath();
      pincel.arc(x, y, raio, 0, Math.PI * 2);
      pincel.fill();
    }
  }

  function andar(agora: number) {
    sobra = Math.min(sobra + (agora - anterior) / 1000, 0.05);
    anterior = agora;
    for (; sobra >= PASSO; sobra -= PASSO) simular();
    desenhar();

    const assentou =
      !gotas.length && Math.abs(subida) < 0.6 && Math.abs(alvo() - nivel) < 0.6 && agitacao(molas) < 1.2;
    quadro = assentou ? 0 : requestAnimationFrame(andar);
  }

  function acordar() {
    if (quadro || !largura || tela.getBoundingClientRect().top > innerHeight) return;
    anterior = performance.now();
    quadro = requestAnimationFrame(andar);
  }

  function medir() {
    largura = tela.clientWidth;
    altura = tela.clientHeight;
    if (!largura) return;
    const escala = Math.min(devicePixelRatio, 2);
    tela.width = Math.round(largura * escala);
    tela.height = Math.round(altura * escala);
    pincel?.setTransform(escala, 0, 0, escala, 0, 0);
    molas = criarMolas(Math.ceil(largura / COLUNA) + 2);
    const porte = largura < 1024 ? 1 : 1.3;
    graos = [
      { x: largura * 0.13, vx: 0, tamanho: 1.2 * porte, pose: 1.1 },
      { x: largura * 0.13 + 46 * porte, vx: 0, tamanho: 0.95 * porte, pose: 2.2 },
      { x: largura * 0.71, vx: 0, tamanho: 1.1 * porte, pose: 1.9 },
    ];
    if (parado) nivel = alvo();
    desenhar();
    if (!parado) acordar();
  }

  const tamanho = new ResizeObserver(medir);
  tamanho.observe(tela);
  const deixarTema = aoMudarTema(() => {
    cores = lerCores();
    desenhar();
  });

  if (!parado) {
    const opcoes = { signal: eventos.signal, passive: true };
    addEventListener("scroll", acordar, opcoes);

    // O mouse arrasta a superfície; um clique ou toque espirra
    let ultimo = { x: 0, y: 0 };
    const local = ({ clientX, clientY }: PointerEvent) => {
      const { left, top } = tela.getBoundingClientRect();
      return { x: clientX - left, y: clientY - top };
    };
    addEventListener(
      "pointermove",
      (evento) => {
        const ponto = local(evento);
        const profundidade = ponto.y - superficie(ponto.x);
        if (nivel > 10 && evento.pointerType === "mouse" && Math.abs(profundidade) < 46) {
          const rapidez = Math.hypot(ponto.x - ultimo.x, ponto.y - ultimo.y);
          mexer(ponto.x, (ultimo.y - ponto.y) * 4 + Math.min(40, rapidez) * 1.4, 26);
          acordar();
        }
        ultimo = ponto;
      },
      opcoes,
    );
    addEventListener(
      "pointerdown",
      (evento) => {
        const { x, y } = local(evento);
        if (nivel < 10 || Math.abs(y - superficie(x) - 20) > 50) return;
        mexer(x, -240, 22);
        respingar(x, 300);
        acordar();
      },
      opcoes,
    );
  }

  return () => {
    cancelAnimationFrame(quadro);
    tamanho.disconnect();
    deixarTema();
    eventos.abort();
  };
}
