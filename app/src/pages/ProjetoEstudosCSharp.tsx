import inicio from "@/assets/images/projetos/estudos-csharp.webp";
import { DemoSenha } from "../components/projetos/DemoSenha";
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

export default function ProjetoEstudosCSharp() {
  usePagina("/projetos/estudos-csharp");
  const { t } = useIdioma();

  return (
    <article>
      <TopoProjeto
        nome="Estudos C#"
        resumo={t(
          "Site de estudos de C# e Entity Framework Core, com uma API em ASP.NET Core que cuida do login e guarda o progresso.",
          "Study site for C# and Entity Framework Core, with an ASP.NET Core API that handles login and saves progress.",
        )}
        imagem={{
          src: inicio,
          alt: t(
            "Página inicial do site de estudos, com os 14 dias do plano e a próxima lição, em uma conta de exemplo",
            "Home page of the study site, with the 14 days of the plan and the next lesson, in a sample account",
          ),
          largura: 1100,
          altura: 688,
        }}
      >
        <BotaoProjeto href="https://github.com/euKauatf/EstudosCSharp">
          {t("Ver o código", "See the code")}
        </BotaoProjeto>
      </TopoProjeto>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-x-14 gap-y-10 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>
              {t(
                "Um plano de 14 dias que lembra onde você parou",
                "A 14-day plan that remembers where you stopped",
              )}
            </TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              {t(
                "O plano começa no C# para quem vem do TypeScript e termina em uma API completa. Cada dia tem uma lição, um teste rápido e tarefas.",
                "The plan starts with C# for people coming from TypeScript and ends with a complete API. Each day has a lesson, a quick quiz and tasks.",
              )}
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              {t(
                "Cada pessoa entra com o próprio login e encontra o que já marcou. Essa parte é a API em C#.",
                "Each person logs in and finds what they've already checked off. That part is the C# API.",
              )}
            </p>
          </div>
          <Ficha
            itens={[
              [t("Minha parte", "My part"), t("Projeto individual", "Solo project")],
              [
                t("Situação", "Status"),
                t("Roda no computador, ainda não publicado", "Runs locally, not published yet"),
              ],
              [t("Período", "Period"), t("Novembro de 2026", "November 2026")],
              [
                t("Tecnologias", "Technologies"),
                "C#, ASP.NET Core, EF Core, SQLite, PostgreSQL, React, TypeScript",
              ],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>
            {t("A API nunca guarda a senha", "The API never stores the password")}
          </TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            {t(
              "Ela guarda o resultado de uma conta demorada, que não dá para desfazer. Guarde a mesma senha duas vezes: o sal, um trecho sorteado, muda, e o resultado muda inteiro. Depois de dez tentativas em um minuto na mesma conta, ela recusa as próximas.",
              "It stores the result of a slow calculation that can't be undone. Save the same password twice: the salt, a random piece, changes, and the whole result changes with it. After ten attempts in a minute on the same account, it refuses the next ones.",
            )}
          </p>
          <DemoSenha />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="py-16 lg:py-24">
          <TituloSecao>{t("O que a API faz", "What the API does")}</TituloSecao>
          <ul className="mt-8 grid gap-x-14 gap-y-7 text-lg leading-relaxed sm:grid-cols-2">
            <li>
              <strong>{t("O login,", "Login,")}</strong>{" "}
              {t(
                "com um cookie que o JavaScript da página não consegue ler. A resposta é a mesma para login inexistente e senha errada.",
                "with a cookie the page's JavaScript can't read. The answer is the same for an unknown login and a wrong password.",
              )}
            </li>
            <li>
              <strong>{t("O progresso de cada pessoa,", "Each person's progress,")}</strong>{" "}
              {t(
                "separado por conta. Quem não entrou recebe 401, e um item inválido recebe 400.",
                "kept separate by account. Anyone who isn't logged in gets a 401, and an invalid item gets a 400.",
              )}
            </li>
            <li>
              <strong>{t("Dois bancos com o mesmo código:", "Two databases with the same code:")}</strong>{" "}
              {t(
                "SQLite no computador e PostgreSQL na hospedagem, pelo Entity Framework Core.",
                "SQLite locally and PostgreSQL on the host, through Entity Framework Core.",
              )}
            </li>
            <li>
              <strong>{t("A entrega do site,", "Serving the website,")}</strong>{" "}
              {t(
                "feito em React. Um servidor só atende as páginas e a API.",
                "built in React. A single server handles the pages and the API.",
              )}
            </li>
          </ul>
        </section>

        <FimProjeto titulo={t("O que falta", "What's left")}>
          <p>
            {t(
              "Publicar o site. O limite de tentativas já passou por uma correção: ele confiava em um cabeçalho do pedido que pode ser inventado. Agora conta por conta, e um teste automatizado confere isso.",
              "Publish the site. The attempt limit has already been fixed: it used to trust a request header that can be faked. Now it counts per account, and an automated test checks that.",
            )}
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
