/**
 * O café que sobe acima do rodapé. A superfície é uma fileira de molas: cada coluna
 * puxa as vizinhas, então um toque em um ponto vira onda e se espalha para os lados.
 */
const COLUNA = 8; // largura de cada coluna, em px
const PASSO = 1 / 120; // segundos por passo da simulação
const TENSAO = 900; // quanto uma coluna puxa a outra
const RETORNO = 14; // quanto a superfície quer voltar a ficar plana
const ATRITO = 2.8;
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

const cor = (nome: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--color-${nome}`);

export function encherRodape(tela: HTMLCanvasElement, rodape: HTMLElement): () => void {
  const pincel = tela.getContext("2d");
  if (!pincel) return () => {};

  const cores = { cafe: cor("cafe"), fundo: cor("canela"), grao: cor("balcao"), risco: cor("creme") };
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const eventos = new AbortController();

  let largura = 0;
  let altura = 0;
  let alturas = new Float32Array(0);
  let velocidades = new Float32Array(0);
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

  const superficie = (x: number) => {
    const posicao = Math.min(alturas.length - 1.001, Math.max(0, x / COLUNA));
    const i = Math.floor(posicao);
    const parte = posicao - i;
    const onda = alturas[i] * (1 - parte) + alturas[i + 1] * parte;
    return altura - nivel - ondulacao(x) - onda;
  };

  function empurrar(x: number, forca: number, alcance: number) {
    const centro = x / COLUNA;
    const raio = alcance / COLUNA;
    const de = Math.max(0, Math.floor(centro - raio * 2));
    const ate = Math.min(alturas.length - 1, Math.ceil(centro + raio * 2));
    for (let i = de; i <= ate; i++) {
      velocidades[i] += forca * Math.exp(-(((i - centro) / raio) ** 2));
    }
  }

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

  function simular(dt: number) {
    const puxao = (alvo() - nivel) * 26 - subida * 8.5;
    subida += puxao * dt;
    nivel = Math.max(0, nivel + subida * dt);
    fase += dt * Math.min(1.6, Math.abs(subida) * 0.02 + agitacao() * 0.05);

    const n = alturas.length;
    for (let i = 0; i < n; i++) {
      const antes = alturas[Math.max(0, i - 1)];
      const depois = alturas[Math.min(n - 1, i + 1)];
      // Ao subir, o café entra desigual e chacoalha
      const entrada = subida * (Math.sin(i * 0.09 + fase * 3) + Math.sin(i * 0.037 - fase * 2));
      velocidades[i] +=
        ((antes + depois - 2 * alturas[i]) * TENSAO -
          alturas[i] * RETORNO -
          velocidades[i] * ATRITO +
          entrada * 0.9) *
        dt;
    }
    for (let i = 0; i < n; i++) alturas[i] += velocidades[i] * dt;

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
      empurrar(gota.x, -gota.raio * 7, 10);
      return false;
    });
  }

  /** A maior velocidade da superfície, em px por segundo. */
  function agitacao() {
    let maior = 0;
    for (const velocidade of velocidades) maior = Math.max(maior, Math.abs(velocidade));
    return maior;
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
      pincel.save();
      pincel.translate(x, superficie(x) - 7 * tamanho + Math.max(0, 24 - nivel));
      pincel.rotate(inclinacao + pose);
      pincel.scale(tamanho, tamanho);
      pincel.beginPath();
      pincel.ellipse(0, 0, 10, 14, 0, 0, Math.PI * 2);
      pincel.fillStyle = cores.grao;
      pincel.fill();
      pincel.beginPath();
      pincel.moveTo(0, -13);
      pincel.bezierCurveTo(5, -7, -5, 5, 0, 13);
      pincel.strokeStyle = cores.risco;
      pincel.lineWidth = 2.4;
      pincel.lineCap = "round";
      pincel.stroke();
      pincel.restore();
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
    for (; sobra >= PASSO; sobra -= PASSO) simular(PASSO);
    desenhar();

    const assentou =
      !gotas.length && Math.abs(subida) < 0.6 && Math.abs(alvo() - nivel) < 0.6 && agitacao() < 1.2;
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
    alturas = new Float32Array(Math.ceil(largura / COLUNA) + 2);
    velocidades = new Float32Array(alturas.length);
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
          empurrar(ponto.x, (ultimo.y - ponto.y) * 4 + Math.min(40, rapidez) * 1.4, 26);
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
        empurrar(x, -240, 22);
        respingar(x, 300);
        acordar();
      },
      opcoes,
    );
  }

  return () => {
    cancelAnimationFrame(quadro);
    tamanho.disconnect();
    eventos.abort();
  };
}
