import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BotaoTema } from "./BotaoTema";
import { Grao } from "./cafe/Grao";
import { LinkSecao } from "./LinkSecao";

const estiloLink = "flex min-h-11 items-center font-medium";

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);
  // No início, o café com leite passa por trás do menu
  const transparente = useLocation().pathname === "/" && !aberto;

  return (
    <header
      className={`relative z-20 transition-colors duration-200 ${transparente ? "bg-creme/0" : "bg-creme"}`}
      onKeyDown={(evento) => evento.key === "Escape" && fechar()}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2 py-5 text-lg font-bold">
          <Grao className="h-6" />
          Kauã Fernandes
        </Link>

        <button
          type="button"
          className="ml-auto min-h-11 px-3 font-semibold md:hidden"
          aria-expanded={aberto}
          aria-controls="menu"
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? "Fechar" : "Menu"}
        </button>

        <nav
          id="menu"
          aria-label="Principal"
          data-aberto={aberto}
          className="menu w-full md:ml-auto md:w-auto"
        >
          <ul className="flex flex-col overflow-hidden px-5 sm:px-8 md:px-0 md:flex-row md:gap-8 md:overflow-visible">
            <li>
              <LinkSecao secao="projetos" onClick={fechar} className={estiloLink}>
                <span className="traco">Projetos</span>
              </LinkSecao>
            </li>
            <li>
              <LinkSecao secao="sobre" onClick={fechar} className={estiloLink}>
                <span className="traco">Sobre</span>
              </LinkSecao>
            </li>
            <li>
              <Link to="/contato" onClick={fechar} className={estiloLink}>
                <span className="traco">Contato</span>
              </Link>
            </li>
            <li>
              <a href="/Curriculo-Kaua.pdf" className={estiloLink}>
                <span className="traco">Currículo</span>
              </a>
            </li>
          </ul>
        </nav>
        <BotaoTema className="-mr-2.5 md:ml-5" />
      </div>
    </header>
  );
}
