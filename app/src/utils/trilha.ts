/** Um ponto do caminho: posição e distância percorrida até ele. */
interface Amostra {
  x: number;
  y: number;
  distancia: number;
}

export interface Caminho {
  d: string;
  comprimento: number;
  fimY: number;
  /** Onde o grão está quando já desceu até certa altura. */
  naAltura: (y: number) => number;
  noPonto: (distancia: number) => { x: number; y: number };
}

/**
 * Lê a página e traça o caminho por onde não há texto:
 * [data-vao] passa entre as duas colunas; [data-margem], pela margem direita;
 * [data-fim] é a chegada. Em tela estreita, tudo desce pela margem esquerda.
 */
function pontosDaPagina(area: HTMLElement): [x: number, y: number][] {
  const base = area.getBoundingClientRect();
  const pontos: [number, number][] = [];

  for (const parada of area.querySelectorAll<HTMLElement>("[data-vao], [data-margem], [data-fim]")) {
    const caixa = parada.getBoundingClientRect();
    const esquerda = caixa.left - base.left;
    const topo = caixa.top - base.top;
    const estreita = base.width < 1024;
    const margemEsquerda = base.width < 640 ? 10 : 16;

    if ("fim" in parada.dataset) {
      pontos.push([estreita ? margemEsquerda : esquerda - 26, topo + caixa.height / 2]);
      continue;
    }

    let x = margemEsquerda;
    if (!estreita && "margem" in parada.dataset) {
      const direita = esquerda + caixa.width;
      x = direita + Math.min(44, (base.width - direita) / 2);
    } else if (!estreita) {
      // offsetLeft ignora as animações, que mudariam a medida
      const colunas = [...parada.children]
        .map((filho) => filho as HTMLElement)
        .sort((a, b) => a.offsetLeft - b.offsetLeft);
      const inicio = colunas[0].offsetParent === parada ? 0 : parada.offsetLeft;
      const vao = (colunas[0].offsetLeft + colunas[0].offsetWidth + colunas[1].offsetLeft) / 2;
      x = esquerda + vao - inicio;
    }
    pontos.push([x, topo], [x, topo + caixa.height]);
  }

  return pontos.length ? [[pontos[0][0], 0], ...pontos] : [];
}

export function tracarCaminho(area: HTMLElement, linha: SVGPathElement): Caminho | null {
  const pontos = pontosDaPagina(area);
  if (pontos.length < 2) return null;

  const d = pontos
    .map(([x, y], i) => {
      if (i === 0) return `M${x} ${y}`;
      const [antesX, antesY] = pontos[i - 1];
      const meio = (antesY + y) / 2;
      return antesX === x ? `L${x} ${y}` : `C${antesX} ${meio} ${x} ${meio} ${x} ${y}`;
    })
    .join("");
  linha.setAttribute("d", d);

  const comprimento = linha.getTotalLength();
  // Ao sair da página, a última medida vem zerada
  if (!comprimento) return null;
  const quantas = Math.ceil(comprimento / 12);
  const amostras: Amostra[] = Array.from({ length: quantas + 1 }, (_, i) => {
    const distancia = (comprimento * i) / quantas;
    const { x, y } = linha.getPointAtLength(distancia);
    return { x, y, distancia };
  });

  /** O caminho nunca sobe, então dá para procurar pela metade. */
  const entre = (chave: "y" | "distancia", valor: number) => {
    let a = 0;
    let b = quantas;
    while (b - a > 1) {
      const meio = (a + b) >> 1;
      if (amostras[meio][chave] <= valor) a = meio;
      else b = meio;
    }
    const [de, ate] = [amostras[a], amostras[b]];
    const parte = (valor - de[chave]) / (ate[chave] - de[chave] || 1);
    return { de, ate, parte: Math.min(1, Math.max(0, parte)) };
  };
  const misturar = (de: number, ate: number, parte: number) => de + (ate - de) * parte;

  return {
    d,
    comprimento,
    fimY: pontos[pontos.length - 1][1],
    naAltura(y) {
      const { de, ate, parte } = entre("y", y);
      return misturar(de.distancia, ate.distancia, parte);
    },
    noPonto(distancia) {
      const { de, ate, parte } = entre("distancia", distancia);
      return { x: misturar(de.x, ate.x, parte), y: misturar(de.y, ate.y, parte) };
    },
  };
}
