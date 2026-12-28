import programacao from "@/assets/images/projetos/sigme.webp";
import modoEscuro from "@/assets/images/projetos/sigme-escuro.webp";
import { DemoInscricao } from "../components/projetos/DemoInscricao";
import {
  BotaoProjeto,
  Ficha,
  FaixaCreme,
  FimProjeto,
  TituloSecao,
  TopoProjeto,
} from "../components/projetos/PaginaProjeto";
import { usePagina } from "../hooks/usePagina";

export default function ProjetoSigme() {
  usePagina("/projetos/sigme");

  return (
    <article>
      <TopoProjeto
        nome="SIGME"
        resumo="Inscrições, sorteio de vagas e presença por QR Code para a Expocanp, o evento acadêmico do IFRJ em Pinheiral."
        imagem={{
          src: programacao,
          alt: "Programação da Expocanp no SIGME, com filtros por dia e um botão para participar de cada atividade",
          largura: 1100,
          altura: 625,
        }}
      >
        <BotaoProjeto href="https://github.com/euKauatf/tccSIGME">Ver o código</BotaoProjeto>
      </TopoProjeto>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-x-14 gap-y-10 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>As vagas eram sorteadas à mão</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              Os alunos se inscreviam nas palestras e oficinas pelo Google Forms.
              Quando faltava vaga, a comissão sorteava e remanejava um por um. A
              presença era marcada em papel.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              O SIGME juntou tudo em um sistema, feito para essa comissão como
              projeto final do nosso curso técnico.
            </p>
          </div>
          <Ficha
            itens={[
              ["Minha parte", "Front-end"],
              ["Equipe", "Seis pessoas, três no código"],
              ["Período", "Junho a novembro de 2025"],
              ["Tecnologias", "React, TypeScript, Tailwind CSS, Laravel, PostgreSQL"],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>Da inscrição ao resultado</TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            Entre nas duas oficinas de terça e faça o sorteio. Elas são no mesmo
            horário, então o sorteio só dá vaga em uma.
          </p>
          <DemoInscricao />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid items-center gap-x-14 gap-y-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>O que eu fiz</TituloSecao>
            <ul className="mt-6 grid gap-5 text-lg leading-relaxed">
              <li>
                <strong>A programação,</strong> com filtro por dia e por situação, e
                a inscrição em cada atividade.
              </li>
              <li>
                <strong>O cadastro de eventos,</strong> que busca palestrante e local
                e confere vagas e horários antes do envio.
              </li>
              <li>
                <strong>Os avisos e as confirmações,</strong> no lugar das janelas
                padrão do navegador.
              </li>
              <li>
                <strong>O modo escuro</strong> e a adaptação das telas ao celular.
              </li>
            </ul>
            <p className="mt-6 text-lg leading-relaxed text-canela">
              A API, com o sorteio, ficou com os meus colegas. Eles também fizeram
              partes do front-end, como o scanner de presença.
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border-8 border-creme sm:border-[12px]">
            <img
              src={modoEscuro}
              width={1100}
              height={625}
              loading="lazy"
              alt="Programação do SIGME no modo escuro, com uma vaga garantida e um sorteio pendente, em dados de exemplo"
              className="block h-auto w-full"
            />
          </div>
        </section>

        <FimProjeto titulo="O que eu faria diferente">
          <p>
            Quem não consegue a vaga volta a ver só o botão “Participar”, sem
            explicação. Hoje eu mostraria “Não contemplado” e o motivo na própria
            atividade, para o aluno entender o que aconteceu.
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
