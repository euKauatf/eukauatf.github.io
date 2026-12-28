import type { Cena } from "../data/cenas";

const SURGIR = 140;
const LARGURA_PEQUENA = 480;
const DESLIZAR = "cubic-bezier(0.65, 0, 0.35, 1)";

/** Transforma o roteiro da cena em animações do navegador, todas com o mesmo relógio. */
export function animarCena(cena: Cena, raiz: Element, camera: Element | null): Animation[] {
  const { duracao, recortes, ponteiro, planos } = cena;
  const em = (ms: number) => Math.min(1, Math.max(0, ms / duracao));
  const animar = (alvo: Element | null, quadros: Keyframe[]) =>
    new Animation(new KeyframeEffect(alvo, quadros, { duration: duracao }));

  const animacoes = [...raiz.querySelectorAll("[data-recorte]")].flatMap((elemento, i) => {
    const { de, ate, quadros = 1, trocas } = recortes[i];
    const surgimento = animar(elemento, [
      { opacity: 0, offset: 0 },
      { opacity: 0, offset: em(de) },
      { opacity: 1, offset: em(de + SURGIR) },
      { opacity: 1, offset: em(ate - SURGIR) },
      { opacity: 0, offset: em(ate) },
      { opacity: 0, offset: 1 },
    ]);
    if (!trocas) return surgimento;

    // Os quadros ficam empilhados em uma imagem; trocar de quadro é subir a pilha
    const pilha = (quadro: number) => `translateY(${(-100 * quadro) / quadros}%)`;
    const ultimo = trocas[trocas.length - 1][1];
    const troca = animar(elemento.firstElementChild, [
      { transform: pilha(0), offset: 0, easing: "steps(1, end)" },
      ...trocas.map(([quando, quadro]) => ({
        transform: pilha(quadro),
        offset: em(quando),
        easing: "steps(1, end)",
      })),
      { transform: pilha(ultimo), offset: 1 },
    ]);
    return [surgimento, troca];
  });

  const lugar = (x: number, y: number) => `translate(${x * 100}%, ${y * 100}%)`;
  const [primeiro] = ponteiro;
  const final = ponteiro[ponteiro.length - 1];
  animacoes.push(
    animar(raiz.querySelector("[data-ponteiro]"), [
      { transform: lugar(primeiro.x, primeiro.y), opacity: 0, offset: 0 },
      ...ponteiro.map(({ chega, sai, x, y }) => [
        { transform: lugar(x, y), opacity: 1, offset: em(chega) },
        { transform: lugar(x, y), opacity: 1, offset: em(sai), easing: DESLIZAR },
      ]).flat(),
      { transform: lugar(final.x, final.y), opacity: 0, offset: em(final.sai + 250) },
      { transform: lugar(final.x, final.y), opacity: 0, offset: 1 },
    ]),
    animar(raiz.querySelector("[data-toque]"), [
      { transform: "scale(0.4)", opacity: 0, offset: 0 },
      ...ponteiro.filter(({ clica }) => clica).flatMap(({ clica = 0 }) => [
        { transform: "scale(0.4)", opacity: 0, offset: em(clica - 1) },
        { transform: "scale(0.4)", opacity: 0.7, offset: em(clica) },
        { transform: "scale(2.2)", opacity: 0, offset: em(clica + 320) },
      ]),
      { transform: "scale(0.4)", opacity: 0, offset: 1 },
    ]),
  );

  if (planos && camera && camera.clientWidth < LARGURA_PEQUENA) {
    // Aproxima do ponto, sem mostrar além das bordas
    const eixo = (centro: number, zoom: number) =>
      Math.min(0, Math.max(1 - zoom, 0.5 - centro * zoom)) * 100;
    const plano = (x: number, y: number, zoom: number) =>
      `translate(${eixo(x, zoom)}%, ${eixo(y, zoom)}%) scale(${zoom})`;
    animacoes.push(
      animar(camera, [
        { transform: plano(0.5, 0.5, 1), offset: 0, easing: DESLIZAR },
        ...planos.flatMap(({ chega, sai, x, y, zoom }) => [
          { transform: plano(x, y, zoom), offset: em(chega) },
          { transform: plano(x, y, zoom), offset: em(sai), easing: DESLIZAR },
        ]),
        { transform: plano(0.5, 0.5, 1), offset: 1 },
      ]),
    );
  }

  return animacoes;
}
