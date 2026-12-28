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
import { usePagina } from "../hooks/usePagina";

export default function ProjetoOtaviano() {
  usePagina("/projetos/otaviano-transportes");

  return (
    <article>
      <TopoProjeto
        nome="Otaviano Transportes"
        resumo="Site de uma transportadora, com formulários de cotação e de rastreio que montam um e-mail organizado para a equipe."
        imagem={{
          src: telaSite,
          alt: "Página inicial do site, com chamada para cotação e formulário expresso",
          largura: 1100,
          altura: 2420,
        }}
        proporcao="1100 / 604"
      >
        <BotaoProjeto href="https://otaviano-transportes.onrender.com">Abrir o site</BotaoProjeto>
        <a
          href="https://github.com/Fhelps32/Otaviano-Transportes"
          className="flex min-h-12 items-center font-semibold"
        >
          <span className="traco traco-fixo">Ver o código</span>
        </a>
      </TopoProjeto>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-x-14 gap-y-10 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>O pedido precisava chegar completo</TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              A empresa precisava de um site que mostrasse os serviços e recebesse
              pedidos de cotação e de rastreio. Só a cotação completa tem onze
              campos, de CEP a CNPJ.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              Cuidei dos dois lados desse pedido: o formulário, para quem
              preenche, e o e-mail, para quem lê.
            </p>
          </div>
          <Ficha
            itens={[
              ["Minha parte", "Front-end e visual dos e-mails"],
              ["Equipe", "Duas pessoas"],
              ["Período", "Janeiro a março de 2026"],
              ["Tecnologias", "React, TypeScript, Tailwind CSS, Laravel"],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>Do formulário ao e-mail</TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            Troque os números. Os campos se formatam enquanto você digita, com as
            mesmas regras do site, e o e-mail acompanha.
          </p>
          <DemoCotacao />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid items-center gap-x-14 gap-y-12 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>O que eu fiz</TituloSecao>
            <ul className="mt-6 grid gap-5 text-lg leading-relaxed">
              <li>
                <strong>As páginas,</strong> em React e TypeScript, organizadas
                primeiro para o celular e depois para telas maiores.
              </li>
              <li>
                <strong>Os formulários,</strong> com máscara de CEP, CPF, CNPJ,
                telefone e valor, e checagem dos dados antes do envio.
              </li>
              <li>
                <strong>O visual dos três e-mails:</strong> cotação completa,
                cotação expressa e rastreio.
              </li>
            </ul>
            <p className="mt-6 text-lg leading-relaxed text-canela">
              A API em Laravel, que recebe os pedidos e envia os e-mails, é do meu
              colega.
            </p>
          </div>
          <div className="mx-auto w-full max-w-72 overflow-hidden rounded-[2rem] border-8 border-espresso lg:mr-0">
            <img
              src={telaCelular}
              width={560}
              height={1180}
              loading="lazy"
              alt="Página inicial do site no celular"
              className="block h-auto w-full"
            />
          </div>
        </section>

        <FimProjeto titulo="O que eu faria diferente">
          <p>
            A cotação expressa tem um componente para computador e outro para
            celular, com a mesma validação escrita duas vezes. Hoje eu faria um só,
            que se adapta à tela: uma regra nova entraria em um lugar.
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
