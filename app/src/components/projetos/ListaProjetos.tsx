import { Link } from "react-router-dom";
import { destaques, outros, type Projeto } from "../../data/projetos";
import { useIdioma } from "../../hooks/useIdioma";
import { TituloComGrao } from "../TituloComGrao";
import { LinkProjeto } from "./LinkProjeto";
import { Tela } from "./Tela";

const estiloLink = "inline-flex min-h-11 items-center font-semibold";

function Imagem({ src, alt, largura, altura }: Projeto["imagem"]) {
  const { t } = useIdioma();

  return (
    <img
      src={src}
      alt={t(...alt)}
      width={largura}
      height={altura}
      loading="lazy"
      className="block h-auto w-full"
    />
  );
}

function Destaque({ projeto, invertido }: { projeto: Projeto; invertido: boolean }) {
  const { t } = useIdioma();
  const { nome, resumo, papel, tecnologias, imagem, rota } = projeto;

  return (
    <li
      data-projeto
      data-vao
      className={`grid items-center gap-x-14 gap-y-6 ${invertido ? "lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-[7fr_5fr]"}`}
    >
      <div className={`moldura ${invertido ? "moldura-direita lg:order-last" : ""}`}>
        <Tela
          rota={rota}
          cena={imagem.cena}
          className="rounded-xl border-8 border-creme sm:border-[12px]"
        >
          <Imagem {...imagem} />
        </Tela>
      </div>
      <div className="acompanha">
        <h3 className="text-3xl font-bold tracking-tight">{nome}</h3>
        <p className="mt-4 text-lg leading-relaxed">{t(...resumo)}</p>
        <p className="mt-4 leading-relaxed text-canela">{t(...papel)}</p>
        <p className="mt-1 leading-relaxed text-canela">{tecnologias}</p>
        <LinkProjeto rota={rota} className={`mt-4 ${estiloLink}`}>
          <span className="traco traco-fixo">{t("Ver o projeto", "See the project")}</span>
          <span className="sr-only">: {nome}</span>
        </LinkProjeto>
      </div>
    </li>
  );
}

function Linha({ projeto }: { projeto: Projeto }) {
  const { t } = useIdioma();
  const { nome, resumo, papel, tecnologias, imagem, rota } = projeto;

  return (
    <li
      data-projeto
      className="grid items-center gap-x-8 gap-y-5 border-t-2 border-creme py-8 sm:grid-cols-[15rem_1fr] lg:grid-cols-[18rem_1fr_auto]"
    >
      <div className="miniatura">
        <Tela rota={rota} cena={imagem.cena} className="rounded-lg border-4 border-creme bg-creme">
          <Imagem {...imagem} />
        </Tela>
      </div>
      <div className="max-w-[38rem]">
        <h3 className="text-xl font-bold">{nome}</h3>
        <p className="mt-2 leading-relaxed">{t(...resumo)}</p>
        <p className="mt-2 leading-relaxed text-canela">
          {t(...papel)} {tecnologias}.
        </p>
      </div>
      <LinkProjeto rota={rota} className={`${estiloLink} sm:col-start-2 lg:col-start-3`}>
        <span className="traco traco-fixo">{t("Ver o projeto", "See the project")}</span>
        <span className="sr-only">: {nome}</span>
      </LinkProjeto>
    </li>
  );
}

export function ListaProjetos() {
  const { t, para, ingles } = useIdioma();

  return (
    <section
      id="projetos"
      tabIndex={-1}
      aria-labelledby="titulo-projetos"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28"
    >
      <TituloComGrao id="titulo-projetos">{t("Projetos", "Projects")}</TituloComGrao>
      {ingles && (
        <p className="mt-6 max-w-[40rem] text-lg leading-relaxed">
          Screenshots are in Portuguese, like the original projects.
        </p>
      )}

      <ul className="mt-12 grid gap-20 lg:gap-28">
        {destaques.map((projeto, indice) => (
          <Destaque key={projeto.nome} projeto={projeto} invertido={indice % 2 === 1} />
        ))}
      </ul>

      <ul data-margem className="mt-20 lg:mt-28">
        {outros.map((projeto) => (
          <Linha key={projeto.nome} projeto={projeto} />
        ))}
      </ul>

      <div className="border-t-2 border-creme pt-8">
        <p className="max-w-[44rem] leading-relaxed text-canela">
          {t("Em C#, também tenho um", "In C#, I also have a")}{" "}
          <a
            className="font-semibold text-cafe underline underline-offset-4"
            href="https://github.com/euKauatf/AutomatizacaoCombosChigau"
          >
            {t("contador de combos", "combo counter")}
          </a>{" "}
          {t(
            "para o restaurante de sushi da família, em andamento.",
            "for my family's sushi restaurant, in progress.",
          )}
        </p>
        <p className="mt-4 text-canela">
          {t("Este site também é um projeto:", "This site is a project too:")}{" "}
          <Link className="font-semibold text-cafe underline underline-offset-4" to={para("/como-fiz")}>
            {t("veja como fiz", "see how I built it")}
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
