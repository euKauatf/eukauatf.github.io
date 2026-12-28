import { useState } from "react";
import { Link } from "react-router-dom";
import { useIdioma } from "../hooks/useIdioma";
import { BotaoIdioma } from "./BotaoIdioma";
import { BotaoTema } from "./BotaoTema";
import { Grao } from "./cafe/Grao";
import { LinkSecao } from "./LinkSecao";

const estiloLink = "flex min-h-11 items-center font-medium";

export function Cabecalho() {
  const { t, para, rota } = useIdioma();
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);
  // No início, o café com leite passa por trás do menu
  const transparente = rota === "/" && !aberto;

  return (
    <header
      className={`relative z-20 transition-colors duration-200 ${transparente ? "bg-creme/0" : "bg-creme"}`}
      onKeyDown={(evento) => evento.key === "Escape" && fechar()}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center px-5 sm:px-8">
        <Link
          to={para("/")}
          className="flex items-center gap-2 py-5 text-lg font-bold max-[23.75rem]:text-base"
        >
          <Grao className="h-6 max-[23.75rem]:hidden" />
          Kauã Fernandes
        </Link>

        <button
          type="button"
          className="ml-auto min-h-11 px-2 font-semibold sm:px-3 md:hidden"
          aria-expanded={aberto}
          aria-controls="menu"
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? t("Fechar", "Close") : "Menu"}
        </button>

        <nav
          id="menu"
          aria-label={t("Principal", "Main")}
          data-aberto={aberto}
          className="menu w-full md:ml-auto md:w-auto"
        >
          <ul className="flex flex-col overflow-hidden px-5 sm:px-8 md:px-0 md:flex-row md:gap-8 md:overflow-visible">
            <li>
              <LinkSecao secao="projetos" onClick={fechar} className={estiloLink}>
                <span className="traco">{t("Projetos", "Projects")}</span>
              </LinkSecao>
            </li>
            <li>
              <LinkSecao secao="sobre" onClick={fechar} className={estiloLink}>
                <span className="traco">{t("Sobre", "About")}</span>
              </LinkSecao>
            </li>
            <li>
              <Link to={para("/contato")} onClick={fechar} className={estiloLink}>
                <span className="traco">{t("Contato", "Contact")}</span>
              </Link>
            </li>
            <li>
              <a
                href={t("/Curriculo-Kaua.pdf", "/Kaua-Fernandes-Resume.pdf")}
                className={estiloLink}
              >
                <span className="traco">{t("Currículo", "Résumé")}</span>
              </a>
            </li>
          </ul>
        </nav>
        <BotaoIdioma className="md:ml-5" />
        <BotaoTema className="-mr-2.5" />
      </div>
    </header>
  );
}
