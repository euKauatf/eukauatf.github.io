import { useEffect, useRef } from "react";
import { encherRodape } from "../../utils/cafeNoRodape";

/** O rodapé se enche de café conforme a página chega ao fim. */
export function CafeNoRodape() {
  const tela = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const rodape = tela.current?.closest("footer");
    if (tela.current && rodape) return encherRodape(tela.current, rodape);
  }, []);

  return (
    <canvas
      ref={tela}
      aria-hidden="true"
      className="cafe-no-rodape pointer-events-none absolute inset-x-0 bottom-full h-40 w-full lg:h-56"
    />
  );
}
