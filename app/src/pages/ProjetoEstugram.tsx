import inicio from "@/assets/images/projetos/estugram-inicio.webp";
import { DemoExercicio } from "../components/projetos/DemoExercicio";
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

export default function ProjetoEstugram() {
  usePagina("/projetos/estugram");
  const { t, codigo } = useIdioma();

  return (
    <article>
      <TopoProjeto
        nome="Estugram"
        resumo={t(
          "Curso de TypeScript e React em que o código roda e é corrigido no próprio navegador. Em andamento.",
          "TypeScript and React course where the code runs and is checked right in the browser. In progress.",
        )}
        imagem={{
          src: inicio,
          alt: t(
            "Página inicial do curso, com a lista de tópicos e a próxima lição",
            "Course home page, with the list of topics and the next lesson",
          ),
          largura: 1100,
          altura: 688,
        }}
      >
        <BotaoProjeto href="https://github.com/euKauatf/Estugram">
          {t("Ver o código", "See the code")}
        </BotaoProjeto>
      </TopoProjeto>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-x-14 gap-y-10 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>
              {t(
                "A lição e o editor na mesma página",
                "The lesson and the editor on the same page",
              )}
            </TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              {t(
                "O curso vai do JavaScript ao Next.js. Dá para mudar os exemplos das lições e ver o resultado na hora. Os exercícios são corrigidos por testes, como em um projeto de trabalho.",
                "The course, in Portuguese, goes from JavaScript to Next.js. You can change the lesson examples and see the result right away. The exercises are checked by tests, like in a work project.",
              )}
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              {t(
                "Não tem servidor nem cadastro: tudo roda no navegador, e o progresso fica salvo nele.",
                "There's no server and no sign-up: everything runs in the browser, and progress is saved there.",
              )}
            </p>
          </div>
          <Ficha
            itens={[
              [t("Minha parte", "My part"), t("Projeto individual", "Solo project")],
              [t("Situação", "Status"), t("4 dos 30 tópicos prontos", "4 of 30 topics ready")],
              [
                t("Período", "Period"),
                t("Em andamento, desde dezembro de 2026", "In progress since December 2026"),
              ],
              [t("Tecnologias", "Technologies"), "React, TypeScript, Tailwind CSS, Web Workers"],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>{t("Ache o bug do desconto", "Find the discount bug")}</TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            {t(
              "Um cliente com 0% de desconto via “desconto não informado”. Rode os testes para achar o erro, corrija o código no editor e rode de novo. Se preferir só ver, abra a versão corrigida ou o laço infinito, que é interrompido sem travar a página.",
              "A customer with a 0% discount saw “discount not provided”. Run the tests to find the mistake, fix the code in the editor and run them again. If you’d rather just watch, open the fixed version or the infinite loop, which gets stopped without freezing the page.",
            )}
          </p>
          <DemoExercicio key={codigo} />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="py-16 lg:py-24">
          <TituloSecao>{t("O que eu fiz", "What I did")}</TituloSecao>
          <ul className="mt-8 grid gap-x-14 gap-y-7 text-lg leading-relaxed sm:grid-cols-2">
            <li>
              <strong>{t("A execução do código,", "Running the code,")}</strong>{" "}
              {t(
                "com o compilador em um Web Worker e cada execução em outro, que pode ser encerrado.",
                "with the compiler in one Web Worker and each run in another, which can be stopped.",
              )}
            </li>
            <li>
              <strong>{t("Os erros em português,", "Errors in Portuguese,")}</strong>{" "}
              {t(
                "traduzidos das mensagens do compilador do TypeScript.",
                "translated from the TypeScript compiler's messages.",
              )}
            </li>
            <li>
              <strong>{t("Os jogos e o treino do dia,", "The games and the daily practice,")}</strong>{" "}
              {t(
                "que repetem mais o que a pessoa errou.",
                "which repeat what the person got wrong more often.",
              )}
            </li>
            <li>
              <strong>{t("A conferência do conteúdo:", "Checking the content:")}</strong>{" "}
              {t(
                "um script testa os 19 exercícios, os exemplos das lições e as 64 questões dos jogos.",
                "a script tests the 19 exercises, the lesson examples and the 64 game questions.",
              )}
            </li>
          </ul>
        </section>

        <FimProjeto titulo={t("O que falta", "What's left")}>
          <p>
            {t(
              "Escrever os outros 26 tópicos e publicar o site. Por enquanto, só dá para usar baixando o código.",
              "Write the other 26 topics and publish the site. For now, you can only use it by downloading the code.",
            )}
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
