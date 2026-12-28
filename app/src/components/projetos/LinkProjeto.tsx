import type { ComponentProps } from "react";
import { Link } from "react-router-dom";
import { marcarTela } from "../../utils/transicao";

interface Props extends Omit<ComponentProps<"a">, "href" | "onClick"> {
  para: string;
}

/** Página interna abre com transição; endereço externo é um link comum. */
export function LinkProjeto({ para, children, ...resto }: Props) {
  if (para.startsWith("http")) {
    return (
      <a {...resto} href={para}>
        {children}
      </a>
    );
  }

  return (
    <Link {...resto} to={para} viewTransition onClick={marcarTela}>
      {children}
    </Link>
  );
}
