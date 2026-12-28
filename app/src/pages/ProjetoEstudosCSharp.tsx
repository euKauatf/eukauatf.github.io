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
import { usePagina } from "../hooks/usePagina";

export default function ProjetoEstudosCSharp() {
  usePagina("/projetos/estudos-csharp");

  return (
    <article>
      <TopoProjeto
        nome="Estudos C#"
        resumo="Site de estudos de C# e Entity Framework Core, com uma API em ASP.NET Core que cuida do login e guarda o progresso."
        imagem={{
          src: inicio,
          alt: "Página inicial do site de estudos, com os 14 dias do plano e a próxima lição, em uma conta de exemplo",
          largura: 1100,
          altura: 688,
        }}
      >
        <BotaoProjeto href="https://github.com/euKauatf/EstudosCSharp">Ver o código</BotaoProjeto>
      </TopoProjeto>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-x-14 gap-y-10 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>Um plano de 14 dias que lembra onde você parou</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              O plano começa no C# para quem vem do TypeScript e termina em uma API completa.
              Cada dia tem uma lição, um teste rápido e tarefas.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              Cada pessoa entra com o próprio login e encontra o que já marcou. Essa parte é a
              API em C#.
            </p>
          </div>
          <Ficha
            itens={[
              ["Minha parte", "Projeto individual"],
              ["Situação", "Roda no computador, ainda não publicado"],
              ["Período", "Novembro de 2026"],
              ["Tecnologias", "C#, ASP.NET Core, EF Core, SQLite, PostgreSQL, React, TypeScript"],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>A API nunca guarda a senha</TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            Ela guarda o resultado de uma conta demorada, que não dá para desfazer. Guarde a
            mesma senha duas vezes: o sal, um trecho sorteado, muda, e o resultado muda inteiro.
            Depois de dez tentativas de entrar em um minuto, ela recusa as próximas.
          </p>
          <DemoSenha />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="py-16 lg:py-24">
          <TituloSecao>O que a API faz</TituloSecao>
          <ul className="mt-8 grid gap-x-14 gap-y-7 text-lg leading-relaxed sm:grid-cols-2">
            <li>
              <strong>O login,</strong> com um cookie que o JavaScript da página não consegue
              ler. A resposta é a mesma para login inexistente e senha errada.
            </li>
            <li>
              <strong>O progresso de cada pessoa,</strong> separado por conta. Quem não entrou
              recebe 401, e um item inválido recebe 400.
            </li>
            <li>
              <strong>Dois bancos com o mesmo código:</strong> SQLite no computador e PostgreSQL
              na hospedagem, pelo Entity Framework Core.
            </li>
            <li>
              <strong>A entrega do site,</strong> feito em React. Um servidor só atende as
              páginas e a API.
            </li>
          </ul>
        </section>

        <FimProjeto titulo="O que falta">
          <p>
            Publicar o site e escrever testes automatizados. Também quero corrigir o limite de
            tentativas: ele confia em um cabeçalho do pedido que pode ser inventado.
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
