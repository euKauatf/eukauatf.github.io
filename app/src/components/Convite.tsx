import { Fragment, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { contatos } from "../data/contatos";
import { useIdioma } from "../hooks/useIdioma";

/** Fim da página inicial: chama para o contato. */
export function Convite() {
  const { t, para } = useIdioma();

  return (
    <section className="mx-auto grid max-w-7xl gap-x-14 gap-y-6 px-5 pt-20 pb-44 sm:px-8 lg:grid-cols-2 lg:pt-28 lg:pb-60">
      <h2 className="max-w-[18ch] text-4xl font-bold tracking-tight text-balance sm:text-5xl">
        {t("Tem uma vaga ou um projeto?", "Have a job or a project?").split(" ").map((palavra, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="inline-block overflow-clip pb-[0.12em] -mb-[0.12em]">
              <span className="palavra inline-block" style={{ "--i": i } as CSSProperties}>
                {palavra}
              </span>
            </span>
          </Fragment>
        ))}
      </h2>
      <div className="lg:pt-1.5">
        <p className="max-w-[38rem] text-lg leading-relaxed">
          {t(
            "Procuro vaga de estágio ou júnior. Também faço freelas: sites de empresa, páginas de divulgação e sistemas sob medida para pequenos negócios.",
            "I'm looking for an internship or a junior position. I also do freelance work: company websites, landing pages and custom systems for small businesses.",
          )}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link
            data-fim
            to={para("/contato")}
            className="botao flex min-h-12 items-center rounded-lg bg-cafe px-6 font-semibold text-papel hover:bg-canela"
          >
            {t("Falar comigo", "Get in touch")}
          </Link>
          <a href={`mailto:${contatos.email}`} className="flex min-h-12 items-center font-semibold">
            <span className="traco traco-fixo">{contatos.email}</span>
          </a>
          <a href={contatos.whatsapp} className="flex min-h-12 items-center font-semibold">
            <span className="traco traco-fixo">WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
