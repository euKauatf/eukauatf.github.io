import { Link, useLocation } from "react-router-dom";
import { contatos } from "../data/contatos";
import { CafeNoRodape } from "./cafe/CafeNoRodape";
import { XicaraDaLeitura } from "./cafe/XicaraDaLeitura";

export function Rodape() {
  // No contato, a xícara ficaria na frente do formulário
  const comXicara = useLocation().pathname !== "/contato";

  return (
    <footer className="relative bg-espresso text-leite">
      <CafeNoRodape />
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>Kauã Fernandes, desenvolvedor full stack</p>
        <ul className="flex flex-wrap gap-x-6 font-semibold">
          <li>
            <Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" to="/como-fiz">
              Como fiz este site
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
