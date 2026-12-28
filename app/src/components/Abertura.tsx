import { Link } from "react-router-dom";
import telaOtaviano from "@/assets/images/tela-otaviano.webp";
import telaOtaviano560 from "@/assets/images/tela-otaviano-560.webp";
import telaOtaviano800 from "@/assets/images/tela-otaviano-800.webp";
import { useIdioma } from "../hooks/useIdioma";
import { CafeComLeite } from "./cafe/CafeComLeite";
import { Placa } from "./cafe/Placa";
import { Vaso } from "./cafe/Vaso";
import { Xicara } from "./cafe/Xicara";
import { LinkSecao } from "./LinkSecao";
import { LinkProjeto } from "./projetos/LinkProjeto";

export function Abertura() {
  const { t, para } = useIdioma();

  return (
    // Sobe por trás do cabeçalho (4,25rem), para o fundo chegar ao topo
    <section className="relative -mt-17 overflow-clip bg-creme pt-17">
      <CafeComLeite />
      <div className="relative mx-auto grid max-w-7xl gap-x-10 px-5 sm:px-8 lg:min-h-150 lg:grid-cols-[5fr_7fr]">
        <div className="pb-12 lg:self-center lg:py-16">
          <Placa className="mb-8 lg:absolute lg:top-0 lg:right-72 lg:mb-0" />

          <h1 className="entra text-[2.375rem] leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.375rem]">
            {t(
              "Kauã Fernandes faz sites e sistemas para problemas do dia a dia.",
              "Kauã Fernandes builds websites and systems for everyday problems.",
            )}
          </h1>
          <p className="entra mt-6 max-w-[34rem] text-lg leading-relaxed text-canela">
            {t(
              "Sou desenvolvedor full stack, com React, TypeScript e C#/.NET. Estudo Engenharia de Software na UGB, onde também estagio.",
              "I'm a full stack developer working with React, TypeScript and C#/.NET. I study Software Engineering at UGB, in Brazil, where I'm also an intern.",
            )}
          </p>

          <div className="entra mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <LinkSecao
              secao="projetos"
              className="flex min-h-12 items-center rounded-lg botao bg-cafe px-6 font-semibold text-papel hover:bg-canela"
            >
              {t("Ver projetos", "See projects")}
            </LinkSecao>
            <Link
              to={para("/contato")}
              className="flex min-h-12 items-center font-semibold"
            >
              <span className="traco traco-fixo">{t("Falar comigo", "Get in touch")}</span>
            </Link>
          </div>
        </div>

        <div data-projeto className="cena flex items-end gap-3 self-end sm:gap-5">
          <Xicara className="pousa w-14 shrink-0 sm:w-28" />
          <LinkProjeto
            rota="/projetos/otaviano-transportes"
            className="tela relative min-w-0 flex-1 rounded-t-xl border-8 border-b-0 border-papel bg-papel shadow-[0_18px_40px_-18px_rgb(var(--sombra)/0.5)] sm:border-[12px] sm:border-b-0"
          >
            <span data-tela className="block aspect-[1280/704] overflow-hidden rounded-t-sm">
              {/* Os mesmos tamanhos estão no preload do index.html */}
              <img
                srcSet={`${telaOtaviano560} 560w, ${telaOtaviano800} 800w, ${telaOtaviano} 1100w`}
                sizes="(min-width: 1024px) 478px, 65vw"
                src={telaOtaviano}
                width={1100}
                height={2420}
                fetchPriority="high"
                alt={t(
                  "Site da Otaviano Transportes, com formulário de cotação de frete",
                  "Otaviano Transportes website, with a freight quote form",
                )}
                className="tela-pagina block h-auto w-full"
              />
            </span>
            <span className="block py-2.5 text-sm font-medium sm:pt-3 sm:pb-1">
              {t("Cliente real, projeto em equipe", "Real client, team project")}
            </span>
          </LinkProjeto>
          <Vaso className="pousa relative -ml-9 w-13 shrink-0 sm:-ml-16 sm:w-24" />
        </div>
      </div>

      <div className="relative h-12 border-t-8 border-madeira-escura bg-madeira" />
    </section>
  );
}
