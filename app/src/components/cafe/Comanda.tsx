import { useLayoutEffect, useRef, type ReactNode } from "react";
import { opcaoMarcada } from "../../data/pedidos";
import { useIdioma } from "../../hooks/useIdioma";
import { Grao } from "./Grao";

export interface Anotado {
  pedido: string;
  prazo: string;
  nome: string;
  email: string;
  mensagem: string;
}

function Item({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-5 border-t-2 border-dashed border-balcao/30 py-2.5">
      <dt className="text-canela">{rotulo}</dt>
      <dd className="font-semibold wrap-anywhere whitespace-pre-line">{children}</dd>
    </div>
  );
}

const LINHA = 7; // quanto o papel anda a cada passo da impressora, em px
const PRIMEIRO = 84; // quanto sai do papel no primeiro item, em px

/** O pedido saindo da impressora. Quando o papel cresce, a parte nova desce aos trancos. */
export function Comanda({ anotado, enviada }: { anotado: Anotado; enviada: boolean }) {
  const { t } = useIdioma();
  const papel = useRef<HTMLDivElement>(null);
  const altura = useRef(0);
  const { pedido, prazo, nome, email, mensagem } = anotado;
  const vazia = !(pedido || prazo || nome || email || mensagem);
  const estavaVazia = useRef(true);

  useLayoutEffect(() => {
    if (!papel.current) return;
    const nova = papel.current.offsetHeight;
    let cresceu = altura.current ? nova - altura.current : 0;
    // O primeiro item troca o aviso inicial: o papel sai mesmo sem crescer
    if (estavaVazia.current && !vazia) cresceu = Math.max(cresceu, PRIMEIRO);
    altura.current = nova;
    estavaVazia.current = vazia;
    if (cresceu <= 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Cada trecho novo se soma ao que ainda está saindo
    papel.current.animate(
      { transform: [`translateY(${-cresceu}px)`, "translateY(0)"] },
      {
        duration: Math.min(800, 160 + cresceu * 6),
        easing: `steps(${Math.max(2, Math.round(cresceu / LINHA))})`,
        composite: "add",
      },
    );
  }, [anotado, enviada, vazia]);

  return (
    <div className="mx-auto max-w-md">
      <div className="relative z-1 h-5 rounded-full bg-espresso" />
      <div className="saida-do-papel -mt-2.5 px-4 sm:px-6">
        <div ref={papel}>
          <div className="dia papel-picotado bg-comanda px-5 pt-9 pb-9 text-cafe">
            <h3 className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
              <Grao className="h-6 w-auto" />
              {t("Sua comanda", "Your order")}
            </h3>
            {vazia ? (
              <p className="mt-3 pb-1 leading-relaxed text-canela">
                {t(
                  "O que você marcar e escrever sai impresso aqui.",
                  "What you choose and write gets printed here.",
                )}
              </p>
            ) : (
              <dl className="mt-4 leading-relaxed">
                {pedido && <Item rotulo={t("Pedido", "Order")}>{t(...opcaoMarcada(pedido))}</Item>}
                {prazo && <Item rotulo={t("Para quando", "By when")}>{t(...opcaoMarcada(prazo))}</Item>}
                {nome && <Item rotulo={t("Nome", "Name")}>{nome}</Item>}
                {email && <Item rotulo={t("E-mail", "Email")}>{email}</Item>}
                {mensagem && (
                  <Item rotulo={t("Mensagem", "Message")}>
                    <span className="line-clamp-6">{mensagem}</span>
                  </Item>
                )}
              </dl>
            )}
            {enviada && (
              <p className="carimbo mt-2 ml-auto w-fit -rotate-6 rounded-lg border-3 border-folha px-4 py-1.5 text-xl font-bold text-folha">
                {t("Enviada", "Sent")}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
