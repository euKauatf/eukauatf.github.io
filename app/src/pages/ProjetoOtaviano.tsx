import telaCelular from "@/assets/images/projetos/otaviano-celular.webp";
import telaSite from "@/assets/images/tela-otaviano.webp";
import { DemoCotacao } from "../components/projetos/DemoCotacao";
import {
  BotaoProjeto,
  Ficha,
  FaixaCreme,
  FimProjeto,
  TituloSecao,
  TopoProjeto,
} from "../components/projetos/PaginaProjeto";
import { useIdioma } from "../hooks/useIdioma";
import { usePagina } from "../hooks/usePagina";

export default function ProjetoOtaviano() {
  usePagina("/projetos/otaviano-transportes");
  const { t } = useIdioma();

  return (
    <article>
      <TopoProjeto
        nome="Otaviano Transportes"
        resumo={t(
          "Site de uma transportadora, com formulários de cotação e de rastreio que montam um e-mail organizado para a equipe.",
          "Website for a freight company, with quote and tracking forms that build a well-organized email for the team.",
        )}
        imagem={{
          src: telaSite,
          alt: t(
            "Página inicial do site, com chamada para cotação e formulário expresso",
            "Home page of the site, with a call to request a quote and an express form",
          ),
          largura: 1100,
          altura: 2420,
        }}
        proporcao="1100 / 604"
      >
        <BotaoProjeto href="https://otaviano-transportes.onrender.com">
          {t("Abrir o site", "Open the site")}
        </BotaoProjeto>
        <a
          href="https://github.com/Fhelps32/Otaviano-Transportes"
          className="flex min-h-12 items-center font-semibold"
        >
          <span className="traco traco-fixo">{t("Ver o código", "See the code")}</span>
        </a>
      </TopoProjeto>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-x-14 gap-y-10 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>
              {t("O pedido precisava chegar completo", "The request had to arrive complete")}
            </TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              {t(
                "A empresa precisava de um site que mostrasse os serviços e recebesse pedidos de cotação e de rastreio. Só a cotação completa tem onze campos, de CEP a CNPJ.",
                "The company needed a site that showed its services and received quote and tracking requests. The full quote alone has eleven fields, from postal code to company tax ID.",
              )}
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              {t(
                "Cuidei dos dois lados desse pedido: o formulário, para quem preenche, e o e-mail, para quem lê.",
                "I took care of both sides of that request: the form, for the person filling it in, and the email, for the person reading it.",
              )}
            </p>
          </div>
          <Ficha
            itens={[
              [
                t("Minha parte", "My part"),
                t("Front-end e visual dos e-mails", "Front end and email design"),
              ],
              [t("Equipe", "Team"), t("Duas pessoas", "Two people")],
              [t("Período", "Period"), t("Janeiro a março de 2026", "January to March 2026")],
              [t("Tecnologias", "Technologies"), "React, TypeScript, Tailwind CSS, Laravel"],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>{t("Do formulário ao e-mail", "From the form to the email")}</TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            {t(
              "Troque os números. Os campos se formatam enquanto você digita, com as mesmas regras do site, e o e-mail acompanha.",
              "Change the numbers. The fields format themselves as you type, with the same rules as the real site, and the email follows.",
            )}
          </p>
          <DemoCotacao />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid items-center gap-x-14 gap-y-12 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>{t("O que eu fiz", "What I did")}</TituloSecao>
            <ul className="mt-6 grid gap-5 text-lg leading-relaxed">
              <li>
                <strong>{t("As páginas,", "The pages,")}</strong>{" "}
                {t(
                  "em React e TypeScript, organizadas primeiro para o celular e depois para telas maiores.",
                  "in React and TypeScript, laid out for phones first and then for larger screens.",
                )}
              </li>
              <li>
                <strong>{t("Os formulários,", "The forms,")}</strong>{" "}
                {t(
                  "com máscara de CEP, CPF, CNPJ, telefone e valor, e checagem dos dados antes do envio.",
                  "with input masks for Brazilian postal codes, tax IDs, phone numbers and amounts, and data checks before sending.",
                )}
              </li>
              <li>
                <strong>{t("O visual dos três e-mails:", "The design of the three emails:")}</strong>{" "}
                {t(
                  "cotação completa, cotação expressa e rastreio.",
                  "full quote, express quote and tracking.",
                )}
              </li>
            </ul>
            <p className="mt-6 text-lg leading-relaxed text-canela">
              {t(
                "A API em Laravel, que recebe os pedidos e envia os e-mails, é do meu colega.",
                "The Laravel API, which receives the requests and sends the emails, is my teammate's work.",
              )}
            </p>
          </div>
          <div className="mx-auto w-full max-w-72 overflow-hidden rounded-[2rem] border-8 border-espresso lg:mr-0">
            <img
              src={telaCelular}
              width={560}
              height={1180}
              loading="lazy"
              alt={t("Página inicial do site no celular", "Home page of the site on a phone")}
              className="block h-auto w-full"
            />
          </div>
        </section>

        <FimProjeto titulo={t("O que eu faria diferente", "What I would do differently")}>
          <p>
            {t(
              "A cotação expressa tem um componente para computador e outro para celular, com a mesma validação escrita duas vezes. Hoje eu faria um só, que se adapta à tela: uma regra nova entraria em um lugar.",
              "The express quote has one component for desktop and another for phones, with the same validation written twice. Today I would build a single one that adapts to the screen, so a new rule would go in one place.",
            )}
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
