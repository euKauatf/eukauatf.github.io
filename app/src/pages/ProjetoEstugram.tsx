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
import { usePagina } from "../hooks/usePagina";

export default function ProjetoEstugram() {
  usePagina("/projetos/estugram");

  return (
    <article>
      <TopoProjeto
        nome="Estugram"
        resumo="Curso de TypeScript e React em que o código roda e é corrigido no próprio navegador. Em andamento."
        imagem={{
          src: inicio,
          alt: "Página inicial do curso, com a lista de tópicos e a próxima lição",
          largura: 1100,
          altura: 688,
        }}
      >
        <BotaoProjeto href="https://github.com/euKauatf/Estugram">Ver o código</BotaoProjeto>
      </TopoProjeto>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-x-14 gap-y-10 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>A lição e o editor na mesma página</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              O curso vai do JavaScript ao Next.js. Dá para mudar os exemplos das
              lições e ver o resultado na hora. Os exercícios são corrigidos por
              testes, como em um projeto de trabalho.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              Não tem servidor nem cadastro: tudo roda no navegador, e o progresso
              fica salvo nele.
            </p>
          </div>
          <Ficha
            itens={[
              ["Minha parte", "Projeto individual"],
              ["Situação", "4 dos 30 tópicos prontos"],
              ["Período", "Em andamento, desde dezembro de 2026"],
              ["Tecnologias", "React, TypeScript, Tailwind CSS, Web Workers"],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>Ache o bug do desconto</TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            Um cliente com 0% de desconto via “desconto não informado”. Rode os testes para
            achar o erro, corrija o código no editor e rode de novo. Se preferir só ver, abra
            a versão corrigida ou o laço infinito, que é interrompido sem travar a página.
          </p>
          <DemoExercicio />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="py-16 lg:py-24">
          <TituloSecao>O que eu fiz</TituloSecao>
          <ul className="mt-8 grid gap-x-14 gap-y-7 text-lg leading-relaxed sm:grid-cols-2">
            <li>
              <strong>A execução do código,</strong> com o compilador em um Web Worker e
              cada execução em outro, que pode ser encerrado.
            </li>
            <li>
              <strong>Os erros em português,</strong> traduzidos das mensagens do
              compilador do TypeScript.
            </li>
            <li>
              <strong>Os jogos e o treino do dia,</strong> que repetem mais o que a pessoa
              errou.
            </li>
            <li>
              <strong>A conferência do conteúdo:</strong> um script testa os 19 exercícios,
              os exemplos das lições e as 64 questões dos jogos.
            </li>
          </ul>
        </section>

        <FimProjeto titulo="O que falta">
          <p>
            Escrever os outros 26 tópicos e publicar o site. Por enquanto, só dá para
            usar baixando o código.
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
