import foto from "@/assets/images/pic1.webp";
import type { Texto } from "../data/paginas";
import { Onda } from "./cafe/Onda";
import { TituloComGrao } from "./TituloComGrao";
import { useIdioma } from "../hooks/useIdioma";

const percurso: { quando: Texto; oque: Texto; onde: string }[] = [
  {
    quando: ["Desde outubro de 2026", "Since October 2026"],
    oque: ["Desenvolvedor de Software (estágio)", "Software Developer (internship)"],
    onde: "UGB",
  },
  {
    quando: ["2026 a 2029 (previsão)", "2026 to 2029 (expected)"],
    oque: ["Engenharia de Software", "Software Engineering degree"],
    onde: "UGB",
  },
  {
    quando: ["2023 a 2025", "2023 to 2025"],
    oque: ["Técnico em Informática", "Technical course in IT"],
    onde: "IFRJ",
  },
];

const ferramentas: { nome: Texto; uso: Texto }[] = [
  {
    nome: ["React e TypeScript", "React and TypeScript"],
    uso: [
      "Por onde comecei. Estão na maioria dos projetos daqui.",
      "Where I started. Most of the projects here use them.",
    ],
  },
  {
    nome: ["C# e .NET", "C# and .NET"],
    uso: [
      "O que uso no estágio, com ASP.NET Core e Entity Framework Core.",
      "What I use at my internship, with ASP.NET Core and Entity Framework Core.",
    ],
  },
  {
    nome: ["Python", "Python"],
    uso: [
      "Para scripts e ferramentas de linha de comando.",
      "For scripts and command-line tools.",
    ],
  },
];

export function Sobre() {
  const { t } = useIdioma();

  return (
    <section id="sobre" tabIndex={-1} aria-labelledby="titulo-sobre" className="relative bg-creme">
      <Onda lado="topo" />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div data-vao className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-[7fr_5fr]">
          <div className="max-w-[40rem]">
            <TituloComGrao id="titulo-sobre">{t("Sobre", "About")}</TituloComGrao>
            <div className="mt-8 grid gap-4 text-lg leading-relaxed">
              <p>
                {t(
                  "Estudo Engenharia de Software na UGB e faço estágio como desenvolvedor de software na própria universidade. Trabalho com C# e ASP.NET Core, e também cuido da acessibilidade dos temas do Moodle.",
                  "I study Software Engineering at UGB, a university in Brazil, and I'm a software developer intern there. I work with C# and ASP.NET Core, and I also take care of accessibility in the university's Moodle themes.",
                )}
              </p>
              <p>
                {t(
                  "Quase tudo o que faço começa em um problema que vi de perto: contar os combos no restaurante da minha família, organizar as inscrições do evento da escola, receber os pedidos de uma transportadora.",
                  "Almost everything I build starts with a problem I saw up close: counting the combos at my family's restaurant, organizing sign-ups for the school event, receiving requests for a freight company.",
                )}
              </p>
              <p>
                {t(
                  "Também ganhei medalha de prata na OBMEP 2022, a olimpíada de matemática das escolas públicas, e continuo gostando de um bom problema de lógica.",
                  "I also won a silver medal at OBMEP 2022, Brazil's math olympiad for public schools, and I still enjoy a good logic problem.",
                )}
              </p>
            </div>
          </div>

          <div className="moldura w-full max-w-72 overflow-hidden rounded-xl border-8 border-papel sm:border-[12px] lg:max-w-96 lg:justify-self-end">
            <img
              src={foto}
              width={324}
              height={339}
              loading="lazy"
              alt={t(
                "Kauã Fernandes, de camisa polo clara, sorrindo",
                "Kauã Fernandes smiling, in a light polo shirt",
              )}
              className="afasta block h-auto w-full"
            />
          </div>
        </div>

        <div data-vao className="mt-16 grid gap-x-14 gap-y-12 lg:mt-20 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">{t("Percurso", "Background")}</h3>
            <ol className="mt-5">
              {percurso.map(({ quando, oque, onde }) => (
                <li
                  key={oque[0]}
                  className="grid gap-x-6 gap-y-1 border-t-2 border-balcao/25 py-4 sm:grid-cols-[12rem_1fr]"
                >
                  <p className="text-canela">{t(...quando)}</p>
                  <p>
                    <strong>{t(...oque)}</strong>, {onde}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="text-2xl font-bold tracking-tight">
              {t("Com o que trabalho", "What I work with")}
            </h3>
            <dl className="mt-5">
              {ferramentas.map(({ nome, uso }) => (
                <div
                  key={nome[0]}
                  className="grid gap-x-6 gap-y-1 border-t-2 border-balcao/25 py-4 sm:grid-cols-[12rem_1fr]"
                >
                  <dt className="font-bold">{t(...nome)}</dt>
                  <dd>{t(...uso)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <Onda lado="base" />
    </section>
  );
}
