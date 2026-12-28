import { Link } from "react-router-dom";
import { DemoMolas } from "../components/bastidores/DemoMolas";
import { DemoWorker } from "../components/bastidores/DemoWorker";
import { Onda } from "../components/cafe/Onda";
import { Xicara } from "../components/cafe/Xicara";
import { LinkSecao } from "../components/LinkSecao";
import { BotaoProjeto, FaixaCreme, TituloSecao } from "../components/projetos/PaginaProjeto";
import type { Texto } from "../data/paginas";
import { usePagina } from "../hooks/usePagina";
import { useIdioma } from "../hooks/useIdioma";

const cuidados: { titulo: Texto; texto: Texto }[] = [
  {
    titulo: ["Movimento com limite.", "Motion with limits."],
    texto: [
      "Quem pede menos movimento no celular ou no computador vê as cenas paradas. As gravações dos projetos nem são baixadas.",
      "People who ask for less motion on their phone or computer see the scenes standing still. The project recordings aren't even downloaded.",
    ],
  },
  {
    titulo: ["Teclado.", "Keyboard."],
    texto: [
      "Dá para usar o site sem mouse, com o foco sempre à vista. O editor do Estugram também.",
      "You can use the site without a mouse, with the focus always in sight. That includes the Estugram editor.",
    ],
  },
  {
    titulo: ["Nada baixa antes da hora.", "Nothing loads too early."],
    texto: [
      "As cenas de cada projeto só chegam quando ele aparece na tela. Juntas, somam 139 KB.",
      "Each project's scenes only load when it appears on screen. Together, they add up to 139 KB.",
    ],
  },
  {
    titulo: ["Conferência.", "Checks."],
    texto: [
      "O axe, programa que procura falhas de acessibilidade, não achou nenhuma em 36 checagens, em telas de computador, tablet e celular.",
      "axe, a program that looks for accessibility problems, found none in 36 checks, on desktop, tablet and phone screens.",
    ],
  },
];

function Medida({ nome, nota, preso }: { nome: string; nota: number; preso: number }) {
  const { t, codigo } = useIdioma();

  return (
    <div className="border-t-2 border-balcao/25 py-5">
      <dt className="font-semibold">{nome}</dt>
      <dd className="mt-3 grid gap-x-14 gap-y-4 sm:grid-cols-2">
        <p>
          <strong className="text-4xl font-bold tracking-tight">{nota}</strong>{" "}
          <span className="text-canela">
            {t("de 100 no Lighthouse", "out of 100 on Lighthouse")}
          </span>
        </p>
        <div>
          <p>
            <strong>{(preso / 1000).toLocaleString(codigo)} s</strong>{" "}
            <span className="text-canela">{t("com a página presa", "with the page blocked")}</span>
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
  const { t, para } = useIdioma();

  return (
    <article>
      <header className="relative bg-creme">
        <div className="relative mx-auto max-w-7xl px-5 pt-10 pb-14 sm:px-8 lg:pt-16 lg:pb-20">
          <h1 className="text-[2.375rem] leading-[1.08] font-bold tracking-tight sm:text-5xl">
            {t("Como fiz este site", "How I built this site")}
          </h1>
          <p className="mt-5 max-w-[40rem] text-lg leading-relaxed">
            {t(
              "Um portfólio com jeito de cafeteria, em React, TypeScript e Tailwind CSS. As animações não usam biblioteca. Aqui estão duas delas por dentro, para você mexer.",
              "A portfolio that feels like a coffee shop, in React, TypeScript and Tailwind CSS. The animations use no library. Here are two of them from the inside, for you to play with.",
            )}
          </p>
          <div className="mt-7 flex">
            <BotaoProjeto href="https://github.com/euKauatf/eukauatf.github.io">
              {t("Ver o código", "See the code")}
            </BotaoProjeto>
          </div>
          <Xicara className="absolute right-24 bottom-3 hidden h-64 lg:block" />
        </div>
        <Onda lado="base" />
      </header>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <TituloSecao>
          {t("O café é uma fileira de molas", "The coffee is a row of springs")}
        </TituloSecao>
        <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
          {t(
            "O café do rodapé não é vídeo. A superfície é dividida em colunas, e cada uma puxa as vizinhas. Quando algo cai em um ponto, o empurrão passa de coluna em coluna e vira onda. Passe o mouse ou o dedo na superfície, ou jogue um grão.",
            "The coffee in the footer isn't a video. Its surface is split into columns, and each one pulls on its neighbors. When something falls at one point, the push travels from column to column and becomes a wave. Move your mouse or finger over the surface, or drop a bean.",
          )}
        </p>
        <DemoMolas />
      </section>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <TituloSecao>
            {t("O líquido não pode travar a página", "The liquid must not freeze the page")}
          </TituloSecao>
          <p className="mt-5 max-w-[40rem] text-lg leading-relaxed">
            {t(
              "O café com leite do início é uma simulação de líquido calculada pela placa de vídeo. Na primeira versão, ela rodava junto com a página e atrasava tudo em um celular lento. A solução foi levar o cálculo para um Web Worker, que trabalha separado.",
              "The coffee with milk on the home page is a liquid simulation calculated by the graphics card. In the first version, it ran together with the page and slowed everything down on a slow phone. The solution was to move the calculation to a Web Worker, which works separately.",
            )}
          </p>
          <dl className="mt-10 max-w-[52rem] border-b-2 border-balcao/25">
            <Medida
              nome={t("Antes, junto com a página", "Before, together with the page")}
              nota={74}
              preso={1190}
            />
            <Medida
              nome={t("Depois, no Web Worker", "After, in the Web Worker")}
              nota={99}
              preso={10}
            />
          </dl>
          <p className="mt-4 mb-12 max-w-[40rem] text-canela">
            {t(
              "Medido no meu computador, com o Lighthouse imitando um celular, em dezembro de 2026. A nota varia um pouco a cada medição. Hoje, a página inicial fica entre 95 e 100.",
              "Measured on my computer, with Lighthouse simulating a phone, in December 2026. The score varies a little each time. Today, the home page stays between 95 and 100.",
            )}
          </p>
          <DemoWorker />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="py-20 lg:py-28">
          <TituloSecao>
            {t("Bonito, mas para todo mundo", "Good-looking, but for everyone")}
          </TituloSecao>
          <ul className="mt-8 grid gap-x-14 gap-y-7 text-lg leading-relaxed sm:grid-cols-2">
            {cuidados.map(({ titulo, texto }) => (
              <li key={titulo[0]}>
                <strong>{t(...titulo)}</strong> {t(...texto)}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-x-14 gap-y-14 pb-44 lg:grid-cols-2 lg:pb-60">
          <div className="max-w-[40rem]">
            <TituloSecao>{t("Usei IA, e conto como", "I used AI, and here's how")}</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              {t(
                "O Claude Code escreveu a maior parte do código deste site. A escolha da direção, o tema de café e as regras são meus, e aprovei cada parte antes de ela entrar. Uma das regras foi não inventar cargo, número nem depoimento. Já os projetos são outra história: a página de cada um diz qual foi a minha parte.",
                "Claude Code wrote most of this site's code. The direction, the coffee theme and the rules are mine, and I approved each part before it went in. One of the rules was not to make up job titles, numbers or testimonials. The projects are another story: each project's page says which part was mine.",
              )}
            </p>
          </div>
          <div className="max-w-[40rem]">
            <TituloSecao>{t("O que falta", "What's left")}</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              {t(
                "Medir em mais navegadores. Até agora, os testes foram no Edge, com o tamanho de computador, tablet e celular. Faltam o Safari e o Firefox.",
                "Measure in more browsers. So far, the tests were in Edge, at desktop, tablet and phone sizes. Safari and Firefox are still missing.",
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 font-semibold">
              <LinkSecao secao="projetos" className="inline-flex min-h-11 items-center">
                <span className="traco traco-fixo">{t("Ver os projetos", "See the projects")}</span>
              </LinkSecao>
              <Link to={para("/contato")} className="inline-flex min-h-11 items-center">
                <span className="traco traco-fixo">{t("Falar comigo", "Get in touch")}</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
