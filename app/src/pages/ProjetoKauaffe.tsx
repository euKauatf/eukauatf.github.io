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
        resumo="Autoatendimento para cafeteria: o cliente pede da mesa, e o painel controla pedidos e estoque."
        imagem={{
          src: cardapio,
          alt: "Cardápio do Kauaffè, com busca, filtros, um café com poucas unidades e outro esgotado",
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
              O Kauaffè é uma cafeteria fictícia. O cliente abre o cardápio, monta o
              pedido e informa o número da mesa. Não precisa de conta, e o pagamento é
              feito com o garçom.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              Do outro lado, a conta de administrador abre um painel com os pedidos e o
              estoque.
            </p>
          </div>
          <Ficha
            itens={[
              ["Minha parte", "Projeto individual"],
              ["Período", "Publicado em junho de 2026"],
              ["Tecnologias", "React, TypeScript, Tailwind CSS, Firebase"],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>Do cardápio ao painel</TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            Monte um pedido e confirme. Ele aparece no painel, e o estoque diminui. O café
            que acaba sai de venda até alguém repor.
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
                <strong>O cardápio,</strong> com busca, filtros e aviso de estoque baixo.
              </li>
              <li>
                <strong>O carrinho,</strong> que respeita o estoque e continua cheio depois
                de recarregar a página.
              </li>
              <li>
                <strong>O login com Google,</strong> que mostra o histórico para o cliente
                e o painel para o administrador.
              </li>
              <li>
                <strong>O painel,</strong> para mudar a situação dos pedidos e corrigir o
                estoque.
              </li>
            </ul>
            <p className="mt-6 text-lg leading-relaxed text-canela">
              Os dados ficam no Firestore, e o login usa o Firebase Auth.
            </p>
          </div>
          <div className="mx-auto w-full max-w-72 overflow-hidden rounded-[2rem] border-8 border-cafe lg:mr-0">
            <img
              src={mesa}
              width={560}
              height={1180}
              loading="lazy"
              alt="Fim do pedido no celular, com o número da mesa e a forma de pagamento"
              className="block h-auto w-full"
            />
          </div>
        </section>

        <FimProjeto titulo="O que eu faria diferente">
          <p>
            O estoque é descontado com o número que estava na tela do cliente. Se duas
            mesas pedirem o último café juntas, as duas conseguem. Hoje eu usaria uma
            transação do Firestore, que confere o estoque na hora de gravar.
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
