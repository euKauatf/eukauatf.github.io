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
import { useIdioma } from "../hooks/useIdioma";
import { usePagina } from "../hooks/usePagina";

export default function ProjetoConexa() {
  usePagina("/projetos/conexa");
  const { t } = useIdioma();

  return (
    <article>
      <TopoProjeto
        nome="Conexa"
        resumo={t(
          "Pesquisas com ex-alunos, para a universidade entender por que eles saem. Em andamento.",
          "Surveys with former students, so the university can understand why they leave. In progress.",
        )}
        imagem={{
          src: resultados,
          alt: t(
            "Resultados de uma pesquisa no Conexa, com a taxa de resposta e um gráfico para cada pergunta",
            "Survey results in Conexa, with the response rate and a chart for each question",
          ),
          largura: 1100,
          altura: 688,
        }}
      >
        <BotaoProjeto href="https://github.com/euKauatf/Conexa">
          {t("Ver o código", "See the code")}
        </BotaoProjeto>
      </TopoProjeto>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-x-14 gap-y-10 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>{t("Quem saiu sabe o motivo", "Those who left know why")}</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              {t(
                "A universidade quer saber por que os alunos saem, curso a curso. No Conexa, uma equipe pequena monta o formulário, escolhe quem vai receber e lê os resultados.",
                "The university wants to know why students leave, program by program. In Conexa, a small team builds the form, chooses who will receive it and reads the results.",
              )}
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              {t(
                "O ex-aluno recebe um link e responde uma vez, sem criar conta. As telas desta página são reais, com pessoas e respostas fictícias.",
                "Former students get a link and answer once, without creating an account. The screens on this page are real, with made-up people and answers.",
              )}
            </p>
          </div>
          <Ficha
            itens={[
              [t("Minha parte", "My part"), t("Front-end", "Front end")],
              [
                t("Equipe", "Team"),
                t("Eu no front-end, colegas na API", "Me on the front end, teammates on the API"),
              ],
              [
                t("Período", "Period"),
                t("Em andamento, desde dezembro de 2026", "In progress since December 2026"),
              ],
              [t("Tecnologias", "Technologies"), "React, TypeScript, Tailwind CSS, .NET 8"],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>
            {t("Resultados sem expor ninguém", "Results without exposing anyone")}
          </TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            {t(
              "Só três pessoas responderam no Curso C, então ele fica oculto. O Curso B some junto, para ninguém descobrir o C pela diferença. Aumente as respostas do Curso C até cinco e veja os dois voltarem.",
              "Only three people answered in Program C, so it stays hidden. Program B disappears too, so nobody can work out C from the difference. Raise the answers in Program C to five and watch both come back.",
            )}
          </p>
          <DemoAnonimato />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="pt-16 lg:pt-24">
          <div className="max-w-[40rem]">
            <TituloSecao>{t("Os dois lados da pesquisa", "Both sides of the survey")}</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              {t(
                "Enquanto a equipe monta o formulário, a prévia ao lado mostra como ele vai chegar. O ex-aluno responde pelo celular e vê quanto falta.",
                "While the team builds the form, the preview next to it shows how it will arrive. Former students answer on their phones and see how much is left.",
              )}
            </p>
          </div>
          <div className="mt-10 grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1fr_17rem]">
            <img
              src={formulario}
              width={1100}
              height={688}
              loading="lazy"
              alt={t(
                "Edição de um formulário no Conexa, com a prévia das perguntas ao lado",
                "Editing a form in Conexa, with a preview of the questions on the side",
              )}
              className="block h-auto w-full rounded-xl border-8 border-creme sm:border-[12px]"
            />
            <div className="mx-auto w-full max-w-72 overflow-hidden rounded-[2rem] border-8 border-espresso">
              <img
                src={resposta}
                width={560}
                height={1149}
                loading="lazy"
                alt={t(
                  "Pesquisa aberta no celular, com duas de cinco perguntas respondidas",
                  "Survey open on a phone, with two of five questions answered",
                )}
                className="block h-auto w-full"
              />
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <TituloSecao>{t("O que eu fiz", "What I did")}</TituloSecao>
          <ul className="mt-8 grid gap-x-14 gap-y-7 text-lg leading-relaxed sm:grid-cols-2">
            <li>
              <strong>{t("O painel da equipe,", "The team dashboard,")}</strong>{" "}
              {t(
                "com perguntas, formulários, público, envios e resultados.",
                "with questions, forms, audience, sends and results.",
              )}
            </li>
            <li>
              <strong>{t("A página do ex-aluno,", "The page for former students,")}</strong>{" "}
              {t(
                "pensada para o celular, porque o link chega por e-mail.",
                "designed for phones, because the link arrives by email.",
              )}
            </li>
            <li>
              <strong>{t("Os resultados anônimos,", "The anonymous results,")}</strong>{" "}
              {t("com gráficos e exportação para planilha.", "with charts and spreadsheet export.")}
            </li>
            <li>
              <strong>{t("O preparo para a API:", "Getting ready for the API:")}</strong>{" "}
              {t(
                "as telas usam dados fictícios por trás de interfaces, e a troca pelos reais acontece em um arquivo só.",
                "the screens use made-up data behind interfaces, and switching to real data happens in a single file.",
              )}
            </li>
          </ul>
          <p className="mt-8 max-w-[40rem] text-lg leading-relaxed text-canela">
            {t(
              "A API em .NET é dos meus colegas e ainda não está ligada ao front-end.",
              "The .NET API is my teammates' work and isn't connected to the front end yet.",
            )}
          </p>
        </section>

        <FimProjeto titulo={t("O que falta", "What's left")}>
          <p>
            {t(
              "Ligar as telas à API, terminar a lista de envios e escrever testes automatizados, que o front-end ainda não tem.",
              "Connect the screens to the API, finish the list of sends and write automated tests, which the front end doesn't have yet.",
            )}
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
