import { useState } from "react";
import type { Texto } from "../../data/paginas";
import { useIdioma } from "../../hooks/useIdioma";

const cafes: { nome: Texto; preco: number; inicial: number }[] = [
  { nome: ["Expresso Tradicional", "Classic Espresso"], preco: 9.9, inicial: 5 },
  { nome: ["Latte Cremoso", "Creamy Latte"], preco: 14.5, inicial: 2 },
  { nome: ["Macchiato de Caramelo", "Caramel Macchiato"], preco: 18, inicial: 1 },
];
const vazio = cafes.map(() => 0);
const cheio = cafes.map((cafe) => cafe.inicial);

const situacoes: { nome: Texto; acao: Texto; papel: string }[] = [
  {
    nome: ["Recebido", "Received"],
    acao: ["Começar preparo", "Start preparing"],
    papel: "bg-[#ffe48f]",
  },
  {
    nome: ["Em preparo", "Preparing"],
    acao: ["Saiu para a mesa", "Send to the table"],
    papel: "bg-white",
  },
  {
    nome: ["A caminho", "On its way"],
    acao: ["Marcar entregue", "Mark as delivered"],
    papel: "bg-white",
  },
  { nome: ["Entregue", "Delivered"], acao: ["Entregue", "Delivered"], papel: "bg-white" },
];

interface Pedido {
  numero: number;
  itens: string[];
  total: number;
  situacao: number;
}

function textoEstoque(estoque: number): Texto {
  if (estoque === 0) return ["Acabou por hoje", "Sold out for today"];
  return estoque <= 3
    ? [`Só ${estoque} no estoque`, `Only ${estoque} left`]
    : [`${estoque} no estoque`, `${estoque} in stock`];
}

const estiloQuantidade =
  "botao size-11 rounded-full bg-[#1c3d95] text-xl font-bold text-white hover:bg-[#10245c] aria-disabled:opacity-35";

export function DemoPedido() {
  const { t, codigo } = useIdioma();
  const reais = (valor: number) =>
    valor.toLocaleString(codigo, { style: "currency", currency: "BRL" });

  const [estoque, setEstoque] = useState(cheio);
  const [carrinho, setCarrinho] = useState(vazio);
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  const total = cafes.reduce((soma, cafe, i) => soma + cafe.preco * carrinho[i], 0);

  function mudar(indice: number, diferenca: number) {
    const quantidade = carrinho[indice] + diferenca;
    if (quantidade < 0 || quantidade > estoque[indice]) return;
    setCarrinho(carrinho.with(indice, quantidade));
  }

  function confirmar() {
    if (total === 0) return;
    const pedido: Pedido = {
      numero: (pedidos[0]?.numero ?? 0) + 1,
      itens: cafes.flatMap((cafe, i) => (carrinho[i] ? `${carrinho[i]}x ${t(...cafe.nome)}` : [])),
      total,
      situacao: 0,
    };
    // O painel da demonstração mostra só os dois últimos
    setPedidos([pedido, ...pedidos].slice(0, 2));
    setEstoque(estoque.map((n, i) => n - carrinho[i]));
    setCarrinho(vazio);
  }

  function avancar(numero: number) {
    setPedidos(
      pedidos.map((p) =>
        p.numero === numero
          ? { ...p, situacao: Math.min(p.situacao + 1, situacoes.length - 1) }
          : p,
      ),
    );
  }

  return (
    <div>
      <div className="dia grid overflow-hidden rounded-xl bg-[#f3f6fb] text-[#17223f] lg:grid-cols-2">
        <div className="flex flex-col p-5 sm:p-8">
          <h3 className="flex min-h-11 items-center text-lg font-bold">
            {t("O cliente, na mesa 5", "The customer, at table 5")}
          </h3>
          <ul>
            {cafes.map(({ nome: [pt, en], preco }, i) => (
              <li
                key={pt}
                className="flex items-center justify-between gap-4 border-b-2 border-[#1c3d95]/20 py-4"
              >
                <div>
                  <p className="font-semibold">{t(pt, en)}</p>
                  <p className="mt-0.5 text-[#4d5875]">
                    {reais(preco)}
                    <span className={`block ${estoque[i] <= 3 ? "text-[#a3231b]" : ""}`}>
                      {t(...textoEstoque(estoque[i]))}
                    </span>
                  </p>
                </div>
                <div className="flex shrink-0 items-center" role="group" aria-label={t(pt, en)}>
                  <button
                    type="button"
                    aria-label={t(`Tirar um ${pt}`, `Remove one ${en}`)}
                    aria-disabled={carrinho[i] === 0}
                    onClick={() => mudar(i, -1)}
                    className={estiloQuantidade}
                  >
                    −
                  </button>
                  <output className="w-10 text-center text-lg font-bold">{carrinho[i]}</output>
                  <button
                    type="button"
                    aria-label={t(`Pôr um ${pt}`, `Add one ${en}`)}
                    aria-disabled={carrinho[i] >= estoque[i]}
                    onClick={() => mudar(i, 1)}
                    className={estiloQuantidade}
                  >
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-lg">
              Total <strong>{reais(total)}</strong>
            </p>
            <button
              type="button"
              aria-disabled={total === 0}
              onClick={confirmar}
              className="botao min-h-12 rounded-full bg-[#1c3d95] px-6 font-semibold text-white hover:bg-[#10245c] aria-disabled:opacity-60"
            >
              {t("Enviar para a cozinha", "Send to the kitchen")}
            </button>
          </div>
        </div>

        <div className="min-h-104 bg-[#d5dff2] p-5 sm:p-8">
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold">{t("A cozinha", "The kitchen")}</h3>
            <button
              type="button"
              aria-disabled={estoque.every((n, i) => n === cheio[i])}
              onClick={() => setEstoque(cheio)}
              className="botao min-h-11 rounded-full bg-white px-5 font-semibold text-[#1c3d95] hover:bg-[#f3f6fb] aria-disabled:opacity-60"
            >
              {t("Repor estoque", "Restock")}
            </button>
          </div>
          <div aria-live="polite">
            {pedidos.length === 0 ? (
              <p className="mt-4">{t("Nenhum pedido ainda.", "No orders yet.")}</p>
            ) : (
              <ul className="mt-4 grid gap-4">
                {pedidos.map(({ numero, itens, total: valor, situacao }) => (
                  <li key={numero} className={`chega p-5 ${situacoes[situacao].papel}`}>
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <p className="text-lg font-bold">
                        {t("Mesa 5", "Table 5")}{" "}
                        <span className="sr-only">
                          , {t("pedido", "order")} {numero}
                        </span>
                      </p>
                      <p className="font-semibold">{t(...situacoes[situacao].nome)}</p>
                    </div>
                    <ul className="mt-2 leading-relaxed">
                      {itens.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <p className="font-bold">{reais(valor)}</p>
                      <button
                        type="button"
                        aria-disabled={situacao === situacoes.length - 1}
                        onClick={() => avancar(numero)}
                        className="botao min-h-11 rounded-full bg-[#1c3d95] px-5 font-semibold text-white hover:bg-[#10245c] aria-disabled:bg-[#d5dff2] aria-disabled:text-[#17223f]"
                      >
                        {t(...situacoes[situacao].acao)}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      <p className="mt-4 text-canela">
        {t(
          "Versão simplificada: nada aqui é enviado para o Kauaffè de verdade.",
          "Simplified version: nothing here is sent to the real Kauaffè.",
        )}
      </p>
    </div>
  );
}
