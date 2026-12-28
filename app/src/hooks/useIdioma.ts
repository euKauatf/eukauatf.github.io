import { useLocation } from "react-router-dom";
import { paginas, type Rota } from "../data/paginas";

const rotas = Object.keys(paginas) as Rota[];

/** A língua vem do endereço: o que começa com /en é a versão em inglês. */
export function useIdioma() {
  const pathname = useLocation().pathname.replace(/(.)\/$/, "$1");
  const ingles = /^\/en(\/|$)/.test(pathname);

  return {
    ingles,
    /** Código para as tags e para formatar números. */
    codigo: ingles ? "en-US" : "pt-BR",
    /** Escolhe o texto da língua atual. Para um texto guardado em par: t(...texto). */
    t: <T>(pt: T, en: T) => (ingles ? en : pt),
    /** Endereço de uma página na língua atual. */
    para: (rota: Rota) => (ingles ? paginas[rota].en : rota),
    /** A página aberta, sem depender da língua. Vazia na 404. */
    rota: rotas.find((rota) => (ingles ? paginas[rota].en : rota) === pathname),
  };
}
