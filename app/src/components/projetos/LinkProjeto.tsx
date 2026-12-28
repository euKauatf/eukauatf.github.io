import type { ComponentProps } from "react";
import { Link } from "react-router-dom";
import type { Rota } from "../../data/paginas";
import { useIdioma } from "../../hooks/useIdioma";
import { marcarTela } from "../../utils/transicao";

interface Props extends Omit<ComponentProps<"a">, "href" | "onClick"> {
  rota: Rota;
}

/** Abre a página de um projeto, com transição. */
export function LinkProjeto({ rota, children, ...resto }: Props) {
  const { para } = useIdioma();

  return (
    <Link {...resto} to={para(rota)} viewTransition onClick={marcarTela}>
      {children}
    </Link>
  );
}
