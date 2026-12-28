import { useEffect } from "react";
import { naoEncontrada, paginas, SITE, type Rota } from "../data/paginas";
import { useIdioma } from "./useIdioma";

/** Atualiza a língua, o título, a descrição e o endereço ao trocar de página. Sem rota, é a 404. */
export function usePagina(rota?: Rota) {
  const { codigo, t, para } = useIdioma();
  const { titulo, descricao } = rota ? paginas[rota] : naoEncontrada;
  const [novoTitulo, novaDescricao] = [t(...titulo), t(...descricao)];
  const endereco = rota && SITE + para(rota);

  useEffect(() => {
    document.documentElement.lang = codigo;
    document.title = novoTitulo;
    document.querySelector('meta[name="description"]')?.setAttribute("content", novaDescricao);
    if (endereco) {
      document.querySelector('link[rel="canonical"]')?.setAttribute("href", endereco);
    }
  }, [codigo, novoTitulo, novaDescricao, endereco]);
}
