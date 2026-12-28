import resultados from "@/assets/images/projetos/conexa.webp";
import formulario from "@/assets/images/projetos/conexa-formulario.webp";
import resposta from "@/assets/images/projetos/conexa-resposta.webp";
import { DemoAnonimato } from "../components/projetos/DemoAnonimato";
import {
  BotaoProjeto,
  Ficha,
  FaixaCreme,
  FimProjeto,
  TituloSecao,
  TopoProjeto,
} from "../components/projetos/PaginaProjeto";
import { usePagina } from "../hooks/usePagina";

export default function ProjetoConexa() {
  usePagina("/projetos/conexa");

  return (
    <article>
      <TopoProjeto
        nome="Conexa"
        resumo="Pesquisas com ex-alunos, para a universidade entender por que eles saem. Em andamento."
        imagem={{
          src: resultados,
          alt: "Resultados de uma pesquisa no Conexa, com a taxa de resposta e um gráfico para cada pergunta",
          largura: 1100,
          altura: 688,
        }}
      >
        <BotaoProjeto href="https://github.com/euKauatf/Conexa">Ver o código</BotaoProjeto>
      </TopoProjeto>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-x-14 gap-y-10 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>Quem saiu sabe o motivo</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              A universidade quer saber por que os alunos saem, curso a curso. No
              Conexa, uma equipe pequena monta o formulário, escolhe quem vai
              receber e lê os resultados.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              O ex-aluno recebe um link e responde uma vez, sem criar conta. As
              telas desta página são reais, com pessoas e respostas fictícias.
            </p>
          </div>
          <Ficha
            itens={[
              ["Minha parte", "Front-end"],
              ["Equipe", "Eu no front-end, colegas na API"],
              ["Período", "Em andamento, desde dezembro de 2026"],
              ["Tecnologias", "React, TypeScript, Tailwind CSS, .NET 8"],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>Resultados sem expor ninguém</TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            Só três pessoas responderam no Curso C, então ele fica oculto. O Curso B
            some junto, para ninguém descobrir o C pela diferença. Aumente as
            respostas do Curso C até cinco e veja os dois voltarem.
          </p>
          <DemoAnonimato />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="pt-16 lg:pt-24">
          <div className="max-w-[40rem]">
            <TituloSecao>Os dois lados da pesquisa</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              Enquanto a equipe monta o formulário, a prévia ao lado mostra como ele
              vai chegar. O ex-aluno responde pelo celular e vê quanto falta.
            </p>
          </div>
          <div className="mt-10 grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1fr_17rem]">
            <img
              src={formulario}
              width={1100}
              height={688}
              loading="lazy"
              alt="Edição de um formulário no Conexa, com a prévia das perguntas ao lado"
              className="block h-auto w-full rounded-xl border-8 border-creme sm:border-[12px]"
            />
            <div className="mx-auto w-full max-w-72 overflow-hidden rounded-[2rem] border-8 border-espresso">
              <img
                src={resposta}
                width={560}
                height={1149}
                loading="lazy"
                alt="Pesquisa aberta no celular, com duas de cinco perguntas respondidas"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <TituloSecao>O que eu fiz</TituloSecao>
          <ul className="mt-8 grid gap-x-14 gap-y-7 text-lg leading-relaxed sm:grid-cols-2">
            <li>
              <strong>O painel da equipe,</strong> com perguntas, formulários,
              público, envios e resultados.
            </li>
            <li>
              <strong>A página do ex-aluno,</strong> pensada para o celular, porque o
              link chega por e-mail.
            </li>
            <li>
              <strong>Os resultados anônimos,</strong> com gráficos e exportação para
              planilha.
            </li>
            <li>
              <strong>O preparo para a API:</strong> as telas usam dados fictícios por
              trás de interfaces, e a troca pelos reais acontece em um arquivo só.
            </li>
          </ul>
          <p className="mt-8 max-w-[40rem] text-lg leading-relaxed text-canela">
            A API em .NET é dos meus colegas e ainda não está ligada ao front-end.
          </p>
        </section>

        <FimProjeto titulo="O que falta">
          <p>
            Ligar as telas à API, terminar a lista de envios e escrever testes
            automatizados, que o front-end ainda não tem.
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
