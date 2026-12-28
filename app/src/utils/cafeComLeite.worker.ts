/**
 * Café com leite no fundo da abertura: uma simulação de fluido em WebGL 2, sem biblioteca.
 * A cada quadro, a velocidade se transporta e perde a compressão (o líquido não some nem se
 * acumula). Ela não carrega tinta, que borraria: carrega o quanto cada ponto saiu do lugar.
 * Os veios são calculados a partir disso, então continuam nítidos e voltam ao desenho calmo.
 * Quando ninguém mexe, o líquido assenta e o desenho para de gastar bateria.
 *
 * Tudo roda em um Web Worker, fora da página, para nunca travar a rolagem nem os cliques.
 */

const VERTICE = `#version 300 es
in vec2 p; out vec2 uv;
void main() { uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

const COMUM = `#version 300 es
precision highp float;
in vec2 uv; out vec4 cor;
uniform vec2 passo; uniform float aspecto; uniform float dt;
`;

const TRANSPORTAR = `${COMUM}
uniform sampler2D velocidade, campo; uniform float perda, arrasta;
void main() {
  vec2 v = texture(velocidade, uv).xy;
  vec2 veio = texture(campo, uv - dt * v * vec2(1. / aspecto, 1.)).xy;
  cor = vec4((veio - dt * v * arrasta) * exp(-perda * dt), 0., 1.);
}`;

/** Mexida: soma valor ao longo do caminho da colher, de a até b. */
const MEXER = `${COMUM}
uniform sampler2D campo; uniform vec2 a, b; uniform float raio; uniform vec3 valor; uniform float limite;
void main() {
  vec2 q = uv * vec2(aspecto, 1.), ab = b - a;
  float t = clamp(dot(q - a, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
  vec2 d = q - a - ab * t;
  vec3 c = texture(campo, uv).xyz + valor * exp(-dot(d, d) / (raio * raio));
  cor = vec4(clamp(c, -limite, limite), 1.);
}`;

const DIVERGENCIA = `${COMUM}
uniform sampler2D velocidade;
void main() {
  float d = texture(velocidade, uv + vec2(passo.x, 0.)).x - texture(velocidade, uv - vec2(passo.x, 0.)).x
          + texture(velocidade, uv + vec2(0., passo.y)).y - texture(velocidade, uv - vec2(0., passo.y)).y;
  cor = vec4(d * .5, 0., 0., 1.);
}`;

const PRESSAO = `${COMUM}
uniform sampler2D pressao, divergencia;
void main() {
  float s = texture(pressao, uv + vec2(passo.x, 0.)).x + texture(pressao, uv - vec2(passo.x, 0.)).x
          + texture(pressao, uv + vec2(0., passo.y)).x + texture(pressao, uv - vec2(0., passo.y)).x;
  cor = vec4((s - texture(divergencia, uv).x) * .25, 0., 0., 1.);
}`;

const CORRIGIR = `${COMUM}
uniform sampler2D pressao, velocidade;
void main() {
  vec2 g = vec2(
    texture(pressao, uv + vec2(passo.x, 0.)).x - texture(pressao, uv - vec2(passo.x, 0.)).x,
    texture(pressao, uv + vec2(0., passo.y)).x - texture(pressao, uv - vec2(0., passo.y)).x);
  cor = vec4(texture(velocidade, uv).xy - g * .5, 0., 1.);
}`;

/** Veios em três tons chapados, no mesmo traço dos desenhos do site. */
const PINTAR = `${COMUM}
uniform sampler2D desvio; uniform vec3 fundo, veio1, veio2, veio3;
float faixa(float nivel, float c, float l) { return smoothstep(nivel - l, nivel + l, c); }
void main() {
  vec2 q = uv * vec2(aspecto, 1.) + texture(desvio, uv).xy;
  float n = q.y * 1.5 + q.x * .55
    + .30 * sin(q.x * 2.3 + q.y * 1.4 + .6)
    + .17 * sin(q.x * 4.1 - q.y * 3.2 + 1.9)
    + .06 * sin(q.x * 8.7 + q.y * 6.1);
  float c = .5 + .5 * sin(n * 9.4);
  float l = fwidth(c) + .004;
  // Atrás do texto, os veios ficam mais finos e claros
  float lado = aspecto > 1. ? smoothstep(.28, .62, uv.x) : .35;
  c *= mix(.80, 1., lado);
  vec3 tom = mix(fundo, veio1, faixa(.56, c, l));
  tom = mix(tom, veio2, faixa(.80, c, l));
  tom = mix(tom, veio3, faixa(.95, c, l));
  cor = vec4(tom, 1.);
}`;

const ALTURA_SIMULACAO = 144;
/** Milissegundos até o líquido assentar depois da última mexida, com freio no fim. */
const DESCANSO = 3200;
const FREIO = 1600;

export type Ponto = [x: number, y: number];
/** Cor de cada camada, em vermelho, verde e azul de 0 a 1. */
export type Tons = Record<"fundo" | "veio1" | "veio2" | "veio3", number[]>;
export type Recado =
  | {
      tipo: "servir";
      tela: OffscreenCanvas;
      largura: number;
      altura: number;
      escala: number;
      parado: boolean;
      tons: Tons;
    }
  | { tipo: "tons"; tons: Tons }
  | { tipo: "tamanho"; largura: number; altura: number }
  | { tipo: "mexer"; a: Ponto; b: Ponto; impulso: Ponto; raio?: number }
  | { tipo: "visivel"; visivel: boolean };

interface Alvo {
  textura: WebGLTexture;
  quadro: WebGLFramebuffer;
  largura: number;
  altura: number;
}

type Servir = Extract<Recado, { tipo: "servir" }>;

function servir({ tela, largura, altura, escala, parado, tons }: Servir) {
  const gl = tela.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
    failIfMajorPerformanceCaveat: true,
  });
  // Sem placa de vídeo, fica a cor lisa de sempre
  if (!gl?.getExtension("EXT_color_buffer_float")) return null;
  const aspecto = largura / altura;

  const compilar = (tipo: number, fonte: string) => {
    const s = gl.createShader(tipo)!;
    gl.shaderSource(s, fonte);
    gl.compileShader(s);
    return s;
  };
  const vertice = compilar(gl.VERTEX_SHADER, VERTICE);
  const programa = (fonte: string) => {
    const p = gl.createProgram();
    gl.attachShader(p, vertice);
    gl.attachShader(p, compilar(gl.FRAGMENT_SHADER, fonte));
    gl.bindAttribLocation(p, 0, "p");
    gl.linkProgram(p);
    const locais = new Map<string, WebGLUniformLocation | null>();
    const local = (nome: string) => {
      if (!locais.has(nome)) locais.set(nome, gl.getUniformLocation(p, nome));
      return locais.get(nome)!;
    };
    return { p, local };
  };
  type Programa = ReturnType<typeof programa>;

  const transportar = programa(TRANSPORTAR);
  const mexer = programa(MEXER);
  const divergir = programa(DIVERGENCIA);
  const pressionar = programa(PRESSAO);
  const corrigir = programa(CORRIGIR);
  const pintar = programa(PINTAR);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const criarAlvo = (altura: number, interno: number, formato: number): Alvo => {
    const largura = Math.max(2, Math.round(altura * aspecto));
    const textura = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, textura);
    gl.texImage2D(gl.TEXTURE_2D, 0, interno, largura, altura, 0, formato, gl.HALF_FLOAT, null);
    for (const [chave, valor] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ])
      gl.texParameteri(gl.TEXTURE_2D, chave, valor);
    const quadro = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, quadro);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, textura, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { textura, quadro, largura, altura };
  };
  /** Lê de um lado e escreve no outro; depois troca. */
  const criarPar = (altura: number, interno: number, formato: number) => ({
    ler: criarAlvo(altura, interno, formato),
    escrever: criarAlvo(altura, interno, formato),
  });
  type Par = ReturnType<typeof criarPar>;

  const velocidade = criarPar(ALTURA_SIMULACAO, gl.RG16F, gl.RG);
  const pressao = criarPar(ALTURA_SIMULACAO, gl.R16F, gl.RED);
  const divergencia = criarAlvo(ALTURA_SIMULACAO, gl.R16F, gl.RED);
  const desvio = criarPar(320, gl.RG16F, gl.RG);

  let dt = 1 / 60;
  const passar = (
    { p, local }: Programa,
    alvo: Alvo | null,
    texturas: Record<string, Alvo>,
    numeros: Record<string, number | number[]> = {},
  ) => {
    gl.useProgram(p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, alvo?.quadro ?? null);
    gl.viewport(0, 0, alvo?.largura ?? tela.width, alvo?.altura ?? tela.height);
    Object.entries(texturas).forEach(([nome, { textura }], i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, textura);
      gl.uniform1i(local(nome), i);
    });
    const { largura, altura } = velocidade.ler;
    for (const [nome, valor] of Object.entries({
      passo: [1 / largura, 1 / altura],
      aspecto,
      dt,
      ...numeros,
    })) {
      if (typeof valor === "number") gl.uniform1f(local(nome), valor);
      else if (valor.length === 2) gl.uniform2fv(local(nome), valor);
      else gl.uniform3fv(local(nome), valor);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const noPar = (
    qual: Programa,
    par: Par,
    texturas: Record<string, Alvo>,
    numeros?: Record<string, number | number[]>,
  ) => {
    passar(qual, par.escrever, texturas, numeros);
    [par.ler, par.escrever] = [par.escrever, par.ler];
  };

  /** Posições em alturas da área: y vai de 0 (base) a 1 (topo). */
  const colher = (a: Ponto, b: Ponto, impulso: Ponto, raio = 0.11) =>
    noPar(mexer, velocidade, { campo: velocidade.ler }, { a, b, raio, valor: [...impulso, 0], limite: 1.6 });

  const simular = () => {
    passar(divergir, divergencia, { velocidade: velocidade.ler });
    for (let i = 0; i < 24; i++) noPar(pressionar, pressao, { pressao: pressao.ler, divergencia });
    noPar(corrigir, velocidade, { pressao: pressao.ler, velocidade: velocidade.ler });
    noPar(transportar, velocidade, { velocidade: velocidade.ler, campo: velocidade.ler }, { perda: 1.1, arrasta: 0 });
    noPar(transportar, desvio, { velocidade: velocidade.ler, campo: desvio.ler }, { perda: 0.16, arrasta: 1 });
  };
  const desenhar = () => passar(pintar, null, { desvio: desvio.ler }, tons);

  // A primeira mexida acontece sozinha, em espiral
  const DURACAO = 1.8;
  let relogio = 0;
  const centro: Ponto = aspecto > 1 ? [aspecto * 0.6, 0.62] : [aspecto * 0.55, 0.42];
  const alcance = Math.min(aspecto, 1) * 0.42;
  const espiral = (t: number): Ponto => {
    const k = t / DURACAO;
    const angulo = k * Math.PI * 3 + 2.4;
    const raio = alcance * (0.25 + 0.75 * k);
    return [centro[0] + Math.cos(angulo) * raio * 1.5, centro[1] + Math.sin(angulo) * raio];
  };
  const primeiraMexida = () => {
    if (relogio >= DURACAO) return;
    const a = espiral(relogio);
    relogio += dt;
    const b = espiral(Math.min(relogio, DURACAO));
    const forca = 0.07 * Math.sin((Math.PI * Math.min(relogio, DURACAO)) / DURACAO);
    colher(a, b, [((b[0] - a[0]) / dt) * forca, ((b[1] - a[1]) / dt) * forca], 0.17);
  };

  const ajustar = (novaLargura: number, novaAltura: number) => {
    altura = novaAltura;
    tela.width = Math.round(novaLargura * escala);
    tela.height = Math.round(novaAltura * escala);
    desenhar();
  };

  if (parado) {
    for (let i = 0; i < 200; i++) {
      primeiraMexida();
      simular();
    }
  }
  ajustar(largura, altura);

  let quadro = 0;
  let anterior = 0;
  let descansaEm = Infinity;
  let visivel = false;
  const rodar = (agora: number) => {
    quadro = 0;
    if (relogio < DURACAO) descansaEm = agora + DESCANSO;
    const ritmo = Math.min(1, Math.max(0, descansaEm - agora) / FREIO);
    dt = Math.min(Math.max((agora - anterior) / 1000, 1 / 240), 1 / 30) * ritmo;
    anterior = agora;
    primeiraMexida();
    simular();
    desenhar();
    if (visivel && agora < descansaEm) quadro = requestAnimationFrame(rodar);
  };
  const acordar = () => {
    if (quadro || !visivel) return;
    anterior = performance.now();
    quadro = requestAnimationFrame(rodar);
  };
  const mexeu = () => {
    descansaEm = performance.now() + DESCANSO;
    acordar();
  };

  return {
    ajustar,
    colorir(novos: Tons) {
      tons = novos;
      desenhar();
    },
    mexer(a: Ponto, b: Ponto, impulso: Ponto, raio?: number) {
      colher(a, b, impulso, raio);
      mexeu();
    },
    mostrar(valor: boolean) {
      visivel = valor && !parado;
      if (visivel) mexeu();
    },
  };
}

let bebida: ReturnType<typeof servir> = null;

self.onmessage = ({ data }: MessageEvent<Recado>) => {
  if (data.tipo === "servir") {
    bebida = servir(data);
    self.postMessage(bebida !== null);
  } else if (data.tipo === "tamanho") bebida?.ajustar(data.largura, data.altura);
  else if (data.tipo === "tons") bebida?.colorir(data.tons);
  else if (data.tipo === "mexer") bebida?.mexer(data.a, data.b, data.impulso, data.raio);
  else bebida?.mostrar(data.visivel);
};
