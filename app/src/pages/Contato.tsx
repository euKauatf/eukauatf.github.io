import { useState, type ReactNode } from "react";
import { FormularioContato } from "../components/FormularioContato";
import { contatos } from "../data/contatos";
import { usePagina } from "../hooks/usePagina";
import { useIdioma } from "../hooks/useIdioma";

function Linha({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div className="grid items-center gap-x-6 border-t-2 border-balcao/25 py-2.5 sm:grid-cols-[7rem_1fr]">
      <dt className="text-canela">{rotulo}</dt>
      <dd className="flex min-h-11 flex-wrap items-center gap-x-5 text-lg font-semibold">
        {children}
      </dd>
    </div>
  );
}

function LinkContato({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-flex min-h-11 items-center">
      <span className="traco traco-fixo">{children}</span>
    </a>
  );
}

function CopiarEmail() {
  const { t } = useIdioma();
  const [aviso, setAviso] = useState("");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(contatos.email);
      setAviso(t("Copiado", "Copied"));
    } catch {
      setAviso(t("Não deu para copiar", "Couldn't copy"));
    }
    setTimeout(() => setAviso(""), 3000);
  }

  return (
    <button
      type="button"
      onClick={copiar}
      className="botao min-h-11 rounded-lg bg-papel px-4 text-base hover:bg-campo"
    >
      <span aria-live="polite">
        {aviso || (
          <>
            {t("Copiar", "Copy")}
            <span className="sr-only"> {t("e-mail", "email")}</span>
          </>
        )}
      </span>
    </button>
  );
}

export default function Contato() {
  usePagina("/contato");
  const { t } = useIdioma();

  return (
    <div className="bg-creme">
      <div className="mx-auto max-w-7xl px-5 pt-10 pb-40 sm:px-8 lg:pt-16 lg:pb-52">
        <h1 className="text-[2.375rem] leading-[1.08] font-bold tracking-tight sm:text-5xl">
          {t("Fale comigo", "Get in touch")}
        </h1>
        <p className="mt-5 max-w-[34rem] text-lg leading-relaxed">
          {t(
            "Procuro vaga de estágio ou júnior e também faço freelas. Monte o pedido aqui embaixo ou use o contato que preferir.",
            "I'm looking for an internship or a junior position, and I also do freelance work. Put your order together below or use whichever contact you prefer.",
          )}
        </p>
        <dl className="mt-10 mb-12 gap-x-14 border-b-2 border-balcao/25 lg:mb-16 lg:grid lg:grid-cols-2">
          <Linha rotulo={t("E-mail", "Email")}>
            <LinkContato href={`mailto:${contatos.email}`}>{contatos.email}</LinkContato>
            <CopiarEmail />
          </Linha>
          <Linha rotulo={t("Telefone", "Phone")}>
            <LinkContato href={contatos.telefone.link}>{t(...contatos.telefone.texto)}</LinkContato>
            <a
              href={contatos.whatsapp}
              className="botao flex min-h-11 items-center rounded-lg bg-papel px-4 text-base hover:bg-campo"
            >
              {t("Chamar no WhatsApp", "Message on WhatsApp")}
            </a>
          </Linha>
          <Linha rotulo="LinkedIn">
            <LinkContato href={contatos.linkedin}>eukauatf</LinkContato>
          </Linha>
          <Linha rotulo="GitHub">
            <LinkContato href={contatos.github}>euKauatf</LinkContato>
          </Linha>
          <Linha rotulo="Instagram">
            <LinkContato href={contatos.instagram}>@kauatf_</LinkContato>
          </Linha>
          <Linha rotulo={t("Cidade", "City")}>{t(...contatos.cidade)}</Linha>
        </dl>
        <FormularioContato />
      </div>
    </div>
  );
}
