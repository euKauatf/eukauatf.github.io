import cardapio from "@/assets/images/projetos/kauaffe-cardapio.webp";
import mesa from "@/assets/images/projetos/kauaffe-mesa.webp";
import { DemoPedido } from "../components/projetos/DemoPedido";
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

export default function ProjetoKauaffe() {
  usePagina("/projetos/kauaffe");
  const { t, codigo } = useIdioma();

  return (
    <article>
      <TopoProjeto
        nome="Kauaffè"
        resumo={t(
          "Autoatendimento para cafeteria: o cliente pede da mesa e acompanha o preparo, e a cozinha recebe a comanda na hora.",
          "Self-service ordering for a coffee shop: customers order from the table and follow the preparation, and the kitchen gets the order right away.",
        )}
        imagem={{
          src: cardapio,
          alt: t(
            "Cardápio do Kauaffè, com um café acabando, outro esgotado e a comanda ao lado",
            "Kauaffè menu, with one coffee running low, another sold out and the order on the side",
          ),
          largura: 1100,
          altura: 688,
        }}
      >
        <BotaoProjeto href="https://kauaffe.vercel.app">
          {t("Abrir o site", "Open the site")}
        </BotaoProjeto>
        <a
          href="https://github.com/euKauatf/Kauaffe"
          className="flex min-h-12 items-center font-semibold"
        >
          <span className="traco traco-fixo">{t("Ver o código", "See the code")}</span>
        </a>
      </TopoProjeto>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-x-14 gap-y-10 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>
              {t("Pedir sem sair da mesa", "Order without leaving the table")}
            </TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              {t(
                "O Kauaffè é uma cafeteria fictícia. O cliente abre o cardápio pelo QR Code da mesa, monta a comanda e acompanha o preparo. Não precisa de conta, e o pagamento é feito com o garçom.",
                "Kauaffè is a made-up coffee shop. Customers open the menu from the QR code on the table, put their order together and follow the preparation. No account is needed, and they pay the waiter.",
              )}
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              {t(
                "Do outro lado, a cozinha recebe a comanda na hora e muda a situação do pedido com um toque. O painel tem uma",
                "On the other side, the kitchen gets the order right away and updates its status with one tap. The dashboard has a",
              )}{" "}
              <a
                href="https://kauaffe.vercel.app/painel/demonstracao"
                className="font-semibold"
              >
                <span className="traco traco-fixo">
                  {t("demonstração sem login", "demo with no login")}
                </span>
              </a>
              .
            </p>
          </div>
          <Ficha
            itens={[
              [t("Minha parte", "My part"), t("Projeto individual", "Solo project")],
              [
                t("Período", "Period"),
                t("Publicado em junho de 2026 e refeito em dezembro", "Published in June 2026 and rebuilt in December"),
              ],
              [t("Tecnologias", "Technologies"), "React, TypeScript, Tailwind CSS, Firebase"],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>{t("Do cardápio ao painel", "From the menu to the dashboard")}</TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            {t(
              "Monte um pedido e envie. Ele aparece na cozinha, e o estoque diminui. O café que acaba sai de venda até alguém repor.",
              "Put an order together and send it. It shows up in the kitchen, and the stock goes down. A coffee that runs out goes off sale until someone restocks it.",
            )}
          </p>
          <DemoPedido key={codigo} />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid items-center gap-x-14 gap-y-12 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>{t("O que eu fiz", "What I did")}</TituloSecao>
            <ul className="mt-6 grid gap-5 text-lg leading-relaxed">
              <li>
                <strong>{t("O cardápio ao vivo,", "The live menu,")}</strong>{" "}
                {t(
                  "com busca, filtros, preço e estoque que mudam sem recarregar a página.",
                  "with search, filters, and prices and stock that change without reloading the page.",
                )}
              </li>
              <li>
                <strong>{t("A comanda,", "The order,")}</strong>{" "}
                {t(
                  "que avisa quando um café acaba ou muda de preço e continua lá depois de recarregar.",
                  "which warns you when a coffee runs out or changes price and is still there after a reload.",
                )}
              </li>
              <li>
                <strong>{t("O acompanhamento,", "Order tracking,")}</strong>{" "}
                {t(
                  "do pedido recebido até a entrega na mesa.",
                  "from the moment it is received to delivery at the table.",
                )}
              </li>
              <li>
                <strong>{t("O painel,", "The dashboard,")}</strong>{" "}
                {t(
                  "com os pedidos da cozinha, o estoque e a demonstração.",
                  "with the kitchen orders, the stock and the demo.",
                )}
              </li>
              <li>
                <strong>{t("As regras do banco,", "The database rules,")}</strong>{" "}
                {t(
                  "que conferem preço, total e estoque de cada pedido e impedem um cliente de ver os pedidos dos outros.",
                  "which check the price, total and stock of each order and keep customers from seeing each other's orders.",
                )}
              </li>
            </ul>
            <p className="mt-6 text-lg leading-relaxed text-canela">
              {t(
                "Os dados ficam no Firestore, e o login usa o Firebase Auth.",
                "The data lives in Firestore, and login uses Firebase Auth.",
              )}
            </p>
          </div>
          <div className="mx-auto w-full max-w-72 overflow-hidden rounded-[2rem] border-8 border-espresso lg:mr-0">
            <img
              src={mesa}
              width={560}
              height={1180}
              loading="lazy"
              alt={t(
                "Acompanhamento no celular: o pedido está a caminho da mesa 7",
                "Order tracking on a phone: the order is on its way to table 7",
              )}
              className="block h-auto w-full"
            />
          </div>
        </section>

        <FimProjeto
          titulo={t("O que mudou na segunda versão", "What changed in the second version")}
        >
          <p>
            {t(
              "Na primeira, o estoque era descontado com o número que estava na tela do cliente. Se duas mesas pedissem o último café juntas, as duas conseguiam.",
              "In the first one, stock was reduced using the number on the customer's screen. If two tables ordered the last coffee at the same time, both got it.",
            )}
          </p>
          <p className="mt-4">
            {t(
              "Agora, uma transação do Firestore confere o estoque na hora de gravar o pedido. Só uma mesa leva o último café, e a outra é avisada.",
              "Now a Firestore transaction checks the stock when the order is saved. Only one table gets the last coffee, and the other is told.",
            )}
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
