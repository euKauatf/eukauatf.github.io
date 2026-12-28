import foto from "@/assets/images/pic1.webp";
import { Onda } from "./cafe/Onda";
import { TituloComGrao } from "./TituloComGrao";

const percurso = [
  { quando: "Desde outubro de 2026", oque: "Desenvolvedor de Software (estágio)", onde: "UGB" },
  { quando: "2026 a 2029 (previsão)", oque: "Engenharia de Software", onde: "UGB" },
  { quando: "2023 a 2025", oque: "Técnico em Informática", onde: "IFRJ" },
];

const ferramentas = [
  { nome: "React e TypeScript", uso: "Por onde comecei. Estão na maioria dos projetos daqui." },
  { nome: "C# e .NET", uso: "O que uso no estágio, com ASP.NET Core e Entity Framework Core." },
  { nome: "Python", uso: "Para scripts e ferramentas de linha de comando." },
];

export function Sobre() {
  return (
    <section id="sobre" tabIndex={-1} aria-labelledby="titulo-sobre" className="relative bg-creme">
      <Onda lado="topo" />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div data-vao className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-[7fr_5fr]">
          <div className="max-w-[40rem]">
            <TituloComGrao id="titulo-sobre">Sobre</TituloComGrao>
            <div className="mt-8 grid gap-4 text-lg leading-relaxed">
              <p>
                Estudo Engenharia de Software na UGB e faço estágio como
                desenvolvedor de software na própria universidade. Trabalho com C# e ASP.NET Core, e
                também cuido da acessibilidade dos temas do Moodle.
              </p>
              <p>
                Quase tudo o que faço começa em um problema que vi de perto: contar os combos
                no restaurante da minha família, organizar as inscrições do evento da escola,
                receber os pedidos de uma transportadora.
              </p>
              <p>
                Também ganhei medalha de prata na OBMEP 2022, a olimpíada de matemática das
                escolas públicas, e continuo gostando de um bom problema de lógica.
              </p>
            </div>
          </div>

          <div className="moldura w-full max-w-72 overflow-hidden rounded-xl border-8 border-papel sm:border-[12px] lg:max-w-96 lg:justify-self-end">
            <img
              src={foto}
              width={870}
              height={870}
              loading="lazy"
              alt="Kauã Fernandes, de óculos e camisa polo clara, olhando para o lado"
              className="afasta block h-auto w-full"
            />
          </div>
        </div>

        <div data-vao className="mt-16 grid gap-x-14 gap-y-12 lg:mt-20 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">Percurso</h3>
            <ol className="mt-5">
              {percurso.map(({ quando, oque, onde }) => (
                <li
                  key={oque}
                  className="grid gap-x-6 gap-y-1 border-t-2 border-balcao/25 py-4 sm:grid-cols-[12rem_1fr]"
                >
                  <p className="text-canela">{quando}</p>
                  <p>
                    <strong>{oque}</strong>, {onde}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="text-2xl font-bold tracking-tight">Com o que trabalho</h3>
            <dl className="mt-5">
              {ferramentas.map(({ nome, uso }) => (
                <div
                  key={nome}
                  className="grid gap-x-6 gap-y-1 border-t-2 border-balcao/25 py-4 sm:grid-cols-[12rem_1fr]"
                >
                  <dt className="font-bold">{nome}</dt>
                  <dd>{uso}</dd>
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
