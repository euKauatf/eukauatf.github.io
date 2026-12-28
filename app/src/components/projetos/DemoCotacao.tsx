import { useId, useState } from "react";
import type { Texto } from "../../data/paginas";
import { useIdioma } from "../../hooks/useIdioma";
import { mascararCep, mascararPeso, mascararValor } from "../../utils/mascaras";

const campos: {
  nome: keyof typeof exemplo;
  rotulo: Texto;
  mascara: (valor: string) => string;
}[] = [
  { nome: "origem", rotulo: ["CEP de origem", "Origin postal code"], mascara: mascararCep },
  { nome: "destino", rotulo: ["CEP de destino", "Destination postal code"], mascara: mascararCep },
  { nome: "peso", rotulo: ["Peso total, em kg", "Total weight, in kg"], mascara: mascararPeso },
  { nome: "valor", rotulo: ["Valor da nota, em R$", "Invoice value, in R$"], mascara: mascararValor },
];

const exemplo = {
  origem: "01001-000",
  destino: "20040-002",
  peso: "850",
  valor: "12.500,00",
};

/** O pedido digitado aparece no modelo de e-mail que a equipe recebe. */
export function DemoCotacao() {
  const { t } = useIdioma();
  const id = useId();
  const [pedido, setPedido] = useState(exemplo);

  const linhas = [
    [t("Origem/Destino:", "From/To:"), `${pedido.origem || "…"} ➔ ${pedido.destino || "…"}`],
    [t("Peso Total:", "Total weight:"), `${pedido.peso || "…"} kg`],
    [t("Valor NF:", "Invoice value:"), `R$ ${pedido.valor || "…"}`],
  ];

  return (
    <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <div className="grid gap-5 sm:grid-cols-2">
          {campos.map(({ nome, rotulo, mascara }) => (
            <div key={nome}>
              <label htmlFor={`${id}-${nome}`} className="font-semibold">
                {t(...rotulo)}
              </label>
              <input
                id={`${id}-${nome}`}
                inputMode="decimal"
                autoComplete="off"
                value={pedido[nome]}
                onChange={(evento) =>
                  setPedido({ ...pedido, [nome]: mascara(evento.target.value) })
                }
                className="mt-2 h-12 w-full rounded-lg border-2 border-balcao bg-papel px-4 text-lg"
              />
            </div>
          ))}
        </div>
        <p className="mt-5 text-canela">
          {t(
            "Demonstração com dados de exemplo. Nada é enviado.",
            "Demo with sample data. Nothing is sent.",
          )}
        </p>
      </div>

      <figure>
        <div className="dia overflow-hidden rounded-xl border border-[#e2e8f0] bg-white text-[#334155]">
          <div className="bg-[#1e293b] px-5 py-6 text-center">
            <p className="text-lg font-bold text-white">Otaviano Transportes</p>
            <p className="mx-auto mt-3 w-fit rounded-full bg-[#90a1b9] px-4 py-1 text-sm font-bold text-[#1e293b]">
              {t("Cotação Padrão", "Standard quote")}
            </p>
          </div>
          <div className="p-5 sm:p-8">
            <p className="font-bold text-[#56657a]">
              {t("Informações da Carga", "Shipment details")}
            </p>
            <dl className="mt-3 rounded-lg bg-[#f8fafc]">
              {linhas.map(([rotulo, valor]) => (
                <div
                  key={rotulo}
                  className="grid grid-cols-[8.25rem_1fr] gap-3 border-b border-[#e2e8f0] px-4 py-3 last:border-0"
                >
                  <dt className="font-semibold text-[#1e293b]">{rotulo}</dt>
                  <dd key={valor} className="valor-novo break-words">
                    {valor}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <figcaption className="mt-3 text-canela">
          {t(
            "Trecho do modelo de e-mail feito para a equipe",
            "Part of the email template built for the team, translated from Portuguese",
          )}
        </figcaption>
      </figure>
    </div>
  );
}
