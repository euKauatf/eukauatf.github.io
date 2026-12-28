import { useEffect } from "react";
import { naoEncontrada, paginas, SITE, type Rota } from "../data/paginas";

/** Atualiza o título, a descrição e o endereço ao trocar de página. Sem rota, é a 404. */
export function usePagina(rota?: Rota) {
  useEffect(() => {
    const { titulo, descricao } = rota ? paginas[rota] : naoEncontrada;
    document.title = titulo;
    document.querySelector('meta[name="description"]')?.setAttribute("content", descricao);
    if (rota) {
      document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE + rota);
    }
  }, [rota]);
}
