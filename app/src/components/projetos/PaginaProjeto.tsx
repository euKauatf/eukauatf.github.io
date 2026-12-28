import type { ReactNode } from "react";
import { useIdioma } from "../../hooks/useIdioma";
import { Onda } from "../cafe/Onda";
import { LinkSecao } from "../LinkSecao";

interface TopoProps {
  nome: string;
  resumo: string;
  imagem: { src: string; alt: string; largura: number; altura: number };
  /** Recorta a imagem a partir do topo, por exemplo "1100 / 604". */
  proporcao?: string;
  /** Links do projeto: site, código. */
  children: ReactNode;
}

export function TopoProjeto({
  nome,
  resumo,
  imagem,
  proporcao,
  children,
}: TopoProps) {
  const { t } = useIdioma();

  return (
    <header className="relative bg-creme">
      <div className="mx-auto max-w-7xl px-5 pt-6 pb-14 sm:px-8 lg:pb-20">
        <LinkSecao
          secao="projetos"
          className="inline-flex min-h-11 items-center font-medium"
        >
          <span className="traco traco-fixo">{t("Voltar aos projetos", "Back to projects")}</span>
        </LinkSecao>

        <div className="mt-6 grid gap-x-14 gap-y-10 lg:grid-cols-[5fr_7fr] lg:items-center">
          <div>
            <h1 className="text-[2.375rem] leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl">
              {nome}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-canela">{resumo}</p>
            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3">{children}</div>
          </div>

          <div className="rounded-xl border-8 border-papel bg-papel sm:border-[12px]">
            <div
              className="overflow-hidden rounded-sm"
              style={{ viewTransitionName: "tela-projeto", aspectRatio: proporcao }}
            >
              <img
                src={imagem.src}
                alt={imagem.alt}
                width={imagem.largura}
                height={imagem.altura}
                fetchPriority="high"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
      <Onda lado="base" />
    </header>
  );
}

export function BotaoProjeto({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="botao flex min-h-12 items-center rounded-lg bg-cafe px-6 font-semibold text-papel hover:bg-canela"
    >
      {children}
    </a>
  );
}

export function TituloSecao({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
      <span className="block overflow-clip pb-[0.12em] -mb-[0.12em]">
        <span className="linha-sobe block">{children}</span>
      </span>
    </h2>
  );
}

export function Ficha({ itens }: { itens: [rotulo: string, valor: string][] }) {
  return (
    <dl className="grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1">
      {itens.map(([rotulo, valor]) => (
        <div key={rotulo}>
          <dt className="text-canela">{rotulo}</dt>
          <dd className="mt-0.5 text-lg font-semibold">{valor}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Faixa creme no meio da página, com as bordas em onda. */
export function FaixaCreme({ children }: { children: ReactNode }) {
  return (
    <section className="relative bg-creme">
      <Onda lado="topo" />
      {children}
      <Onda lado="base" />
    </section>
  );
}

export function FimProjeto({ titulo, children }: { titulo: string; children: ReactNode }) {
  const { t } = useIdioma();

  return (
    <section className="max-w-[40rem] pb-44 lg:pb-60">
      <TituloSecao>{titulo}</TituloSecao>
      <div className="mt-5 text-lg leading-relaxed">{children}</div>
      <LinkSecao
        secao="projetos"
        className="mt-8 inline-flex min-h-11 items-center font-semibold"
      >
        <span className="traco traco-fixo">
          {t("Ver os outros projetos", "See the other projects")}
        </span>
      </LinkSecao>
    </section>
  );
}
