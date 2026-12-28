import { Link } from "react-router-dom";
import { paginas } from "../data/paginas";
import { useIdioma } from "../hooks/useIdioma";

/** Abre a mesma página na outra língua, sem sair do lugar. */
export function BotaoIdioma({ className = "" }: { className?: string }) {
  const { ingles, rota = "/" } = useIdioma();

  return (
    <Link
      to={ingles ? rota : paginas[rota].en}
      preventScrollReset
      lang={ingles ? "pt-BR" : "en"}
      hrefLang={ingles ? "pt-BR" : "en"}
      title={ingles ? "Ver em português" : "View in English"}
      className={`botao grid size-11 place-items-center rounded-full font-semibold ${className}`}
    >
      <span>
        {ingles ? "PT" : "EN"}
        <span className="sr-only">{ingles ? ", português" : ", English"}</span>
      </span>
    </Link>
  );
}
