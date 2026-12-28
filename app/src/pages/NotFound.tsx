import { Link } from "react-router-dom";
import { XicaraVirada } from "../components/cafe/XicaraVirada";
import { LinkSecao } from "../components/LinkSecao";
import { usePagina } from "../hooks/usePagina";
import { useIdioma } from "../hooks/useIdioma";

export default function NotFound() {
  usePagina();
  const { t, para } = useIdioma();

  return (
    <section className="overflow-clip bg-creme">
      <div className="mx-auto grid min-h-[60svh] max-w-7xl gap-x-14 gap-y-12 px-5 sm:px-8 lg:grid-cols-2">
        <div className="pt-12 lg:self-center lg:py-16">
          <h1 className="text-[2.375rem] leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl">
            {t("Página não encontrada", "Page not found")}
          </h1>
          <p className="mt-5 max-w-[32rem] text-lg leading-relaxed text-canela">
            {t(
              "O endereço pode ter mudado ou ter sido digitado errado.",
              "The address may have changed or been mistyped.",
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link
              to={para("/")}
              className="botao flex min-h-12 items-center rounded-lg bg-cafe px-6 font-semibold text-papel hover:bg-canela"
            >
              {t("Ir para o início", "Go to the home page")}
            </Link>
            <LinkSecao secao="projetos" className="flex min-h-12 items-center font-semibold">
              <span className="traco traco-fixo">{t("Ver projetos", "See projects")}</span>
            </LinkSecao>
          </div>
        </div>
        <XicaraVirada className="w-full max-w-md self-end lg:justify-self-end" />
      </div>
      <div data-balcao className="h-12 border-t-8 border-madeira-escura bg-madeira" />
    </section>
  );
}
