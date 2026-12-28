import { Link } from "react-router-dom";
import { destaques, outros, type Projeto } from "../../data/projetos";
import { Pesquisa } from "../cafe/Pesquisa";
import { TituloComGrao } from "../TituloComGrao";
import { LinkProjeto } from "./LinkProjeto";
import { Tela } from "./Tela";

const estiloLink = "inline-flex min-h-11 items-center font-semibold";

function Imagem({ src, alt, largura, altura }: NonNullable<Projeto["imagem"]>) {
  return (
    <img
      src={src}
      alt={alt}
      width={largura}
      height={altura}
      loading="lazy"
      className="block h-auto w-full"
    />
  );
}

function Destaque({ projeto, invertido }: { projeto: Projeto; invertido: boolean }) {
  const { nome, resumo, papel, tecnologias, imagem, link } = projeto;

  return (
    <li
      data-projeto
      data-vao
      className={`grid items-center gap-x-14 gap-y-6 ${invertido ? "lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-[7fr_5fr]"}`}
    >
      {imagem && (
        <div className={`moldura ${invertido ? "moldura-direita lg:order-last" : ""}`}>
          <Tela
            para={link.para}
            cena={imagem.cena}
            className="rounded-xl border-8 border-creme sm:border-[12px]"
          >
            <Imagem {...imagem} />
          </Tela>
        </div>
      )}
      <div className="acompanha">
        <h3 className="text-3xl font-bold tracking-tight">{nome}</h3>
        <p className="mt-4 text-lg leading-relaxed">{resumo}</p>
        <p className="mt-4 leading-relaxed text-canela">{papel}</p>
        <p className="mt-1 leading-relaxed text-canela">{tecnologias}</p>
        <LinkProjeto para={link.para} className={`mt-4 ${estiloLink}`}>
          <span className="traco traco-fixo">{link.texto}</span>
          <span className="sr-only">: {nome}</span>
        </LinkProjeto>
      </div>
    </li>
  );
}

function Linha({ projeto }: { projeto: Projeto }) {
  const { nome, resumo, papel, tecnologias, imagem, link } = projeto;

  return (
    <li
      data-projeto
      className="grid items-center gap-x-8 gap-y-5 border-t-2 border-creme py-8 sm:grid-cols-[15rem_1fr] lg:grid-cols-[18rem_1fr_auto]"
    >
      <div className="miniatura">
        <Tela para={link.para} cena={imagem?.cena} className="rounded-lg bg-creme">
          {imagem ? (
            <Imagem {...imagem} />
          ) : (
            <>
              <Pesquisa className="block h-auto w-full" />
              <span className="sr-only">{nome}</span>
            </>
          )}
        </Tela>
      </div>
      <div className="max-w-[38rem]">
        <h3 className="text-xl font-bold">{nome}</h3>
        <p className="mt-2 leading-relaxed">{resumo}</p>
        <p className="mt-2 leading-relaxed text-canela">
          {papel} {tecnologias}.
        </p>
      </div>
      <LinkProjeto para={link.para} className={`${estiloLink} sm:col-start-2 lg:col-start-3`}>
        <span className="traco traco-fixo">{link.texto}</span>
        <span className="sr-only">: {nome}</span>
      </LinkProjeto>
    </li>
  );
}

export function ListaProjetos() {
  return (
    <section
      id="projetos"
      tabIndex={-1}
      aria-labelledby="titulo-projetos"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28"
    >
      <TituloComGrao id="titulo-projetos">Projetos</TituloComGrao>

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
        Em C#, também tenho um{" "}
        <a
          className="font-semibold text-cafe underline underline-offset-4"
          href="https://github.com/euKauatf/AutomatizacaoCombosChigau"
        >
          contador de combos
        </a>{" "}
        para o restaurante de sushi da família, em andamento, e a{" "}
        <a
          className="font-semibold text-cafe underline underline-offset-4"
          href="https://github.com/euKauatf/EstudosCSharp/tree/main/api"
        >
          API de login e progresso
        </a>{" "}
        do meu site de estudos, em ASP.NET Core.
        </p>
        <p className="mt-4 text-canela">
          Este site também é um projeto:{" "}
          <Link className="font-semibold text-cafe underline underline-offset-4" to="/como-fiz">
            veja como fiz
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
