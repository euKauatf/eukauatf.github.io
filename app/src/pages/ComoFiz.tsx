import { Link } from "react-router-dom";
import { DemoMolas } from "../components/bastidores/DemoMolas";
import { DemoWorker } from "../components/bastidores/DemoWorker";
import { Onda } from "../components/cafe/Onda";
import { Xicara } from "../components/cafe/Xicara";
import { LinkSecao } from "../components/LinkSecao";
import { BotaoProjeto, FaixaCreme, TituloSecao } from "../components/projetos/PaginaProjeto";
import { usePagina } from "../hooks/usePagina";

const cuidados = [
  {
    titulo: "Movimento com limite.",
    texto:
      "Quem pede menos movimento no celular ou no computador vê as cenas paradas. As gravações dos projetos nem são baixadas.",
  },
  {
    titulo: "Teclado.",
    texto: "Dá para usar o site sem mouse, com o foco sempre à vista. O editor do Estugram também.",
  },
  {
    titulo: "Nada baixa antes da hora.",
    texto: "As cenas de cada projeto só chegam quando ele aparece na tela. Juntas, somam 139 KB.",
  },
  {
    titulo: "Conferência.",
    texto:
      "O axe, programa que procura falhas de acessibilidade, não achou nenhuma em 36 checagens, em telas de computador, tablet e celular.",
  },
];

function Medida({ nome, nota, preso }: { nome: string; nota: number; preso: number }) {
  return (
    <div className="border-t-2 border-balcao/25 py-5">
      <dt className="font-semibold">{nome}</dt>
      <dd className="mt-3 grid gap-x-14 gap-y-4 sm:grid-cols-2">
        <p>
          <strong className="text-4xl font-bold tracking-tight">{nota}</strong>{" "}
          <span className="text-canela">de 100 no Lighthouse</span>
        </p>
        <div>
          <p>
            <strong>{(preso / 1000).toLocaleString("pt-BR")} s</strong>{" "}
            <span className="text-canela">com a página presa</span>
          </p>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-balcao/20">
            <div className="h-full rounded-full bg-cafe" style={{ width: `${preso / 12}%` }} />
          </div>
        </div>
      </dd>
    </div>
  );
}

export default function ComoFiz() {
  usePagina("/como-fiz");

  return (
    <article>
      <header className="relative bg-creme">
        <div className="relative mx-auto max-w-7xl px-5 pt-10 pb-14 sm:px-8 lg:pt-16 lg:pb-20">
          <h1 className="text-[2.375rem] leading-[1.08] font-bold tracking-tight sm:text-5xl">
            Como fiz este site
          </h1>
          <p className="mt-5 max-w-[40rem] text-lg leading-relaxed">
            Um portfólio com jeito de cafeteria, em React, TypeScript e Tailwind CSS. As animações
            não usam biblioteca. Aqui estão duas delas por dentro, para você mexer.
          </p>
          <div className="mt-7 flex">
            <BotaoProjeto href="https://github.com/euKauatf/eukauatf.github.io">
              Ver o código
            </BotaoProjeto>
          </div>
          <Xicara className="absolute right-24 bottom-3 hidden h-64 lg:block" />
        </div>
        <Onda lado="base" />
      </header>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <TituloSecao>O café é uma fileira de molas</TituloSecao>
        <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
          O café do rodapé não é vídeo. A superfície é dividida em colunas, e cada uma puxa as
          vizinhas. Quando algo cai em um ponto, o empurrão passa de coluna em coluna e vira onda.
          Passe o mouse ou o dedo na superfície, ou jogue um grão.
        </p>
        <DemoMolas />
      </section>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <TituloSecao>O líquido não pode travar a página</TituloSecao>
          <p className="mt-5 max-w-[40rem] text-lg leading-relaxed">
            O café com leite do início é uma simulação de líquido calculada pela placa de vídeo. Na
            primeira versão, ela rodava junto com a página e atrasava tudo em um celular lento. A
            solução foi levar o cálculo para um Web Worker, que trabalha separado.
          </p>
          <dl className="mt-10 max-w-[52rem] border-b-2 border-balcao/25">
            <Medida nome="Antes, junto com a página" nota={74} preso={1190} />
            <Medida nome="Depois, no Web Worker" nota={99} preso={10} />
          </dl>
          <p className="mt-4 mb-12 max-w-[40rem] text-canela">
            Medido no meu computador, com o Lighthouse imitando um celular, em dezembro de 2026. A
            nota varia um pouco a cada medição. Hoje, a página inicial fica entre 95 e 100.
          </p>
          <DemoWorker />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="py-20 lg:py-28">
          <TituloSecao>Bonito, mas para todo mundo</TituloSecao>
          <ul className="mt-8 grid gap-x-14 gap-y-7 text-lg leading-relaxed sm:grid-cols-2">
            {cuidados.map(({ titulo, texto }) => (
              <li key={titulo}>
                <strong>{titulo}</strong> {texto}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-x-14 gap-y-14 pb-44 lg:grid-cols-2 lg:pb-60">
          <div className="max-w-[40rem]">
            <TituloSecao>Usei IA, e conto como</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              O Claude Code escreveu a maior parte do código deste site. A escolha da direção, o
              tema de café e as regras são meus, e aprovei cada parte antes de ela entrar. Uma das
              regras foi não inventar cargo, número nem depoimento. Já os projetos são outra
              história: a página de cada um diz qual foi a minha parte.
            </p>
          </div>
          <div className="max-w-[40rem]">
            <TituloSecao>O que falta</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              Medir em mais navegadores. Até agora, os testes foram no Edge, com o tamanho de
              computador, tablet e celular. Faltam o Safari e o Firefox.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 font-semibold">
              <LinkSecao secao="projetos" className="inline-flex min-h-11 items-center">
                <span className="traco traco-fixo">Ver os projetos</span>
              </LinkSecao>
              <Link to="/contato" className="inline-flex min-h-11 items-center">
                <span className="traco traco-fixo">Falar comigo</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
