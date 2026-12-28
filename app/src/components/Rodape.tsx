import { Link } from "react-router-dom";
import { contatos } from "../data/contatos";
import { useIdioma } from "../hooks/useIdioma";
import { CafeNoRodape } from "./cafe/CafeNoRodape";
import { XicaraDaLeitura } from "./cafe/XicaraDaLeitura";

export function Rodape() {
  const { t, para, rota } = useIdioma();
  // No contato, a xícara ficaria na frente do formulário
  const comXicara = rota !== "/contato";

  return (
    <footer className="relative bg-espresso text-leite">
      <CafeNoRodape />
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {t("Kauã Fernandes, desenvolvedor full stack", "Kauã Fernandes, full stack developer")}
        </p>
        <ul className="flex flex-wrap gap-x-6 font-semibold">
          <li>
            <Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" to={para("/como-fiz")}>
              {t("Como fiz este site", "How I built this site")}
            </Link>
          </li>
          <li>
            <a className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href={contatos.github}>
              GitHub
            </a>
          </li>
          <li>
            <a className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href={contatos.linkedin}>
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
      {comXicara && <XicaraDaLeitura />}
    </footer>
  );
}
