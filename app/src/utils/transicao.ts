import type { MouseEvent } from "react";

/** A tela clicada cresce até virar o topo da página do projeto. */
export function marcarTela(evento: MouseEvent<HTMLElement>) {
  document
    .querySelectorAll<HTMLElement>("[data-tela]")
    .forEach((tela) => (tela.style.viewTransitionName = ""));

  const tela = evento.currentTarget
    .closest("[data-projeto]")
    ?.querySelector<HTMLElement>("[data-tela]");
  if (tela) tela.style.viewTransitionName = "tela-projeto";
}
