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
import { usePagina } from "../hooks/usePagina";

export default function ProjetoKauaffe() {
  usePagina("/projetos/kauaffe");

  return (
    <article>
      <TopoProjeto
        nome="Kauaffè"
        resumo="Autoatendimento para cafeteria: o cliente pede da mesa e acompanha o preparo, e a cozinha recebe a comanda na hora."
        imagem={{
          src: cardapio,
          alt: "Cardápio do Kauaffè, com um café acabando, outro esgotado e a comanda ao lado",
          largura: 1100,
          altura: 688,
        }}
      >
        <BotaoProjeto href="https://kauaffe.vercel.app">Abrir o site</BotaoProjeto>
        <a
          href="https://github.com/euKauatf/Kauaffe"
          className="flex min-h-12 items-center font-semibold"
        >
          <span className="traco traco-fixo">Ver o código</span>
        </a>
      </TopoProjeto>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-x-14 gap-y-10 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>Pedir sem sair da mesa</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              O Kauaffè é uma cafeteria fictícia. O cliente abre o cardápio pelo QR Code
              da mesa, monta a comanda e acompanha o preparo. Não precisa de conta, e o
              pagamento é feito com o garçom.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              Do outro lado, a cozinha recebe a comanda na hora e muda a situação do
              pedido com um toque. O painel tem uma{" "}
              <a
                href="https://kauaffe.vercel.app/painel/demonstracao"
                className="font-semibold"
              >
                <span className="traco traco-fixo">demonstração sem login</span>
              </a>
              .
            </p>
          </div>
          <Ficha
            itens={[
              ["Minha parte", "Projeto individual"],
              ["Período", "Publicado em junho de 2026 e refeito em dezembro"],
              ["Tecnologias", "React, TypeScript, Tailwind CSS, Firebase"],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>Do cardápio ao painel</TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            Monte um pedido e envie. Ele aparece na cozinha, e o estoque diminui. O café que
            acaba sai de venda até alguém repor.
          </p>
          <DemoPedido />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid items-center gap-x-14 gap-y-12 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>O que eu fiz</TituloSecao>
            <ul className="mt-6 grid gap-5 text-lg leading-relaxed">
              <li>
                <strong>O cardápio ao vivo,</strong> com busca, filtros, preço e estoque que
                mudam sem recarregar a página.
              </li>
              <li>
                <strong>A comanda,</strong> que avisa quando um café acaba ou muda de preço e
                continua lá depois de recarregar.
              </li>
              <li>
                <strong>O acompanhamento,</strong> do pedido recebido até a entrega na mesa.
              </li>
              <li>
                <strong>O painel,</strong> com os pedidos da cozinha, o estoque e a
                demonstração.
              </li>
              <li>
                <strong>As regras do banco,</strong> que conferem preço, total e estoque de
                cada pedido e impedem um cliente de ver os pedidos dos outros.
              </li>
            </ul>
            <p className="mt-6 text-lg leading-relaxed text-canela">
              Os dados ficam no Firestore, e o login usa o Firebase Auth.
            </p>
          </div>
          <div className="mx-auto w-full max-w-72 overflow-hidden rounded-[2rem] border-8 border-espresso lg:mr-0">
            <img
              src={mesa}
              width={560}
              height={1180}
              loading="lazy"
              alt="Acompanhamento no celular: o pedido está a caminho da mesa 7"
              className="block h-auto w-full"
            />
          </div>
        </section>

        <FimProjeto titulo="O que mudou na segunda versão">
          <p>
            Na primeira, o estoque era descontado com o número que estava na tela do
            cliente. Se duas mesas pedissem o último café juntas, as duas conseguiam.
          </p>
          <p className="mt-4">
            Agora, uma transação do Firestore confere o estoque na hora de gravar o pedido.
            Só uma mesa leva o último café, e a outra é avisada.
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
