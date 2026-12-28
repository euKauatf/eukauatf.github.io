import { useEffect, type RefObject } from "react";

/** As apresentações automáticas esperam umas pelas outras, para não disputar a atenção. */
let vez: Promise<void> = Promise.resolve();

/**
 * Toca as animações do projeto uma vez, quando ele chega ao meio da tela,
 * e de novo quando o mouse ou o teclado passa por ele.
 */
export function useApresentacao(
  raiz: RefObject<Element | null>,
  preparar: (raiz: Element) => Animation[] | Promise<Animation[]>,
) {
  useEffect(() => {
    const alvo = raiz.current;
    if (!alvo || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animacoes: Animation[] = [];
    let noMeio = false;
    let apresentou = false;
    const eventos = new AbortController();

    async function tocar() {
      if (animacoes.some((animacao) => animacao.playState === "running")) return;
      for (const animacao of animacoes) {
        animacao.currentTime = 0;
        animacao.play();
      }
      // Ao sair da página, as animações são canceladas e a espera termina com erro
      await Promise.all(animacoes.map((animacao) => animacao.finished)).catch(() => {});
    }

    function apresentar() {
      if (!noMeio || apresentou || !animacoes.length) return;
      apresentou = true;
      vez = vez.then(() => {
        if (noMeio) return tocar();
        apresentou = false;
      });
    }

    const vista = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        noMeio = isIntersecting;
        apresentar();
      },
      { rootMargin: "-35% 0px" },
    );

    Promise.resolve(preparar(alvo)).then(
      (prontas) => {
        if (eventos.signal.aborted) return;
        animacoes = prontas;
        vista.observe(alvo);
        const opcoes = { signal: eventos.signal };
        alvo.closest("[data-tela]")?.addEventListener("pointerenter", tocar, opcoes);
        alvo.closest("[data-projeto]")?.addEventListener("focusin", tocar, opcoes);
      },
      // Sem os quadros, fica a tela parada
      () => {},
    );

    return () => {
      eventos.abort();
      vista.disconnect();
      animacoes.forEach((animacao) => animacao.cancel());
      animacoes = [];
    };
  }, [raiz, preparar]);
}
