import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { useIdioma } from "../hooks/useIdioma";
import { Cabecalho } from "./Cabecalho";
import { Rodape } from "./Rodape";

export function Layout() {
  const { pathname, hash } = useLocation();
  const { t, rota } = useIdioma();
  const pagina = rota ?? pathname;
  const conteudo = useRef<HTMLElement>(null);
  const anterior = useRef(pagina);

  // Ao trocar de página, o teclado e o leitor de tela começam no conteúdo novo.
  // Trocar só a língua mantém a pessoa no botão.
  useEffect(() => {
    if (anterior.current === pagina) return;
    anterior.current = pagina;
    const secao = hash ? document.getElementById(hash.slice(1)) : null;
    (secao ?? conteudo.current)?.focus({ preventScroll: true });
  }, [pagina, hash]);

  return (
    <>
      <a
        href="#conteudo"
        onClick={(evento) => {
          evento.preventDefault();
          conteudo.current?.focus();
        }}
        className="sr-only z-30 rounded-lg bg-cafe font-semibold text-papel focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:px-5 focus:py-3"
      >
        {t("Pular para o conteúdo", "Skip to content")}
      </a>
      <Cabecalho />
      <main ref={conteudo} id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Rodape />
      <ScrollRestoration />
    </>
  );
}
