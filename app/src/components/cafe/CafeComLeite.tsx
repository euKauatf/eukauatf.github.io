import { useEffect, useRef } from "react";
import type { Ponto, Recado, Tons } from "../../utils/cafeComLeite.worker";
import { cor } from "../../utils/cores";
import { aoMudarTema } from "../../utils/tema";

const partes = (nome: string) =>
  [1, 3, 5].map((i) => parseInt(cor(nome).slice(i, i + 2), 16) / 255);

const lerTons = (): Tons => ({
  fundo: partes("creme"),
  veio1: partes("veio-1"),
  veio2: partes("veio-2"),
  veio3: partes("veio-3"),
});

/** Coloca a bebida no recipiente e avisa o worker do que acontece na página. */
function servir(recipiente: HTMLElement) {
  const tela = document.createElement("canvas");
  if (!("transferControlToOffscreen" in tela)) return () => {};
  tela.className = "cafe-com-leite block size-full opacity-0";
  recipiente.append(tela);

  const worker = new Worker(new URL("../../utils/cafeComLeite.worker.ts", import.meta.url), {
    type: "module",
  });
  const enviar = (recado: Recado, levar: Transferable[] = []) => worker.postMessage(recado, levar);
  const eventos = new AbortController();
  const opcoes = { signal: eventos.signal, passive: true };
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const offscreen = tela.transferControlToOffscreen();
  const { clientWidth: largura, clientHeight: altura } = recipiente;
  const escala = Math.min(devicePixelRatio, 1.5);
  const tons = lerTons();
  enviar({ tipo: "servir", tela: offscreen, largura, altura, escala, parado, tons }, [offscreen]);
  const deixarTema = aoMudarTema(() => enviar({ tipo: "tons", tons: lerTons() }));

  const tamanho = new ResizeObserver(() =>
    enviar({ tipo: "tamanho", largura: recipiente.clientWidth, altura: recipiente.clientHeight }),
  );
  tamanho.observe(recipiente);

  let visivel = false;
  const vista = new IntersectionObserver(([{ isIntersecting }]) => {
    visivel = isIntersecting;
    enviar({ tipo: "visivel", visivel });
  });
  vista.observe(recipiente);

  function parar() {
    eventos.abort();
    tamanho.disconnect();
    vista.disconnect();
    deixarTema();
    worker.terminate();
    tela.remove();
  }
  worker.onmessage = ({ data: serviu }: MessageEvent<boolean>) =>
    serviu ? tela.classList.remove("opacity-0") : parar();
  worker.onerror = parar;
  if (parado) return parar;

  // O mouse é a colher, também em cima do menu
  let ultimo: { ponto: Ponto; quando: number } | undefined;
  addEventListener(
    "pointermove",
    ({ clientX, clientY, timeStamp }) => {
      if (!visivel) return;
      const { left, bottom, height } = recipiente.getBoundingClientRect();
      if (clientY > bottom) return;
      const ponto: Ponto = [(clientX - left) / height, (bottom - clientY) / height];
      if (ultimo && timeStamp - ultimo.quando < 120) {
        const forca = 0.12 / Math.max((timeStamp - ultimo.quando) / 1000, 0.008);
        const impulso: Ponto = [
          (ponto[0] - ultimo.ponto[0]) * forca,
          (ponto[1] - ultimo.ponto[1]) * forca,
        ];
        enviar({ tipo: "mexer", a: ultimo.ponto, b: ponto, impulso });
      }
      ultimo = { ponto, quando: timeStamp };
    },
    opcoes,
  );

  // Rolar a página também balança a bebida, para funcionar no celular
  let rolagem = scrollY;
  addEventListener(
    "scroll",
    () => {
      const dy = Math.max(-0.12, Math.min(0.12, (scrollY - rolagem) / recipiente.clientHeight));
      rolagem = scrollY;
      if (!visivel || !dy) return;
      const largo = recipiente.clientWidth / recipiente.clientHeight;
      for (const [x, sentido] of [[0.25, 2.5], [0.75, -2.5]]) {
        const a: Ponto = [largo * x, 0.45];
        enviar({ tipo: "mexer", a, b: [a[0], a[1] + dy], impulso: [0, dy * sentido], raio: 0.2 });
      }
    },
    opcoes,
  );

  return parar;
}

/** Fundo líquido da abertura. Só começa depois da página, para não atrasar o conteúdo. */
export function CafeComLeite() {
  const recipiente = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let parar: (() => void) | undefined;
    const comecar = () => {
      if (recipiente.current) parar = servir(recipiente.current);
    };

    if (document.readyState === "complete") comecar();
    else addEventListener("load", comecar, { once: true });

    return () => {
      removeEventListener("load", comecar);
      parar?.();
    };
  }, []);

  return (
    <div
      ref={recipiente}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 bottom-12"
    />
  );
}
