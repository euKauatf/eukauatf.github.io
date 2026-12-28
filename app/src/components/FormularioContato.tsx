import { useState, type FormEvent } from "react";
import { contatos } from "../data/contatos";
import type { Texto } from "../data/paginas";
import { pedidos, prazos } from "../data/pedidos";
import { useIdioma } from "../hooks/useIdioma";
import { Comanda, type Anotado } from "./cafe/Comanda";

const ENDERECO = "https://formspree.io/f/xkoadjlw";

type Campo = "name" | "email" | "message";
type Erros = Partial<Record<Campo, Texto>>;

const VAZIO: Anotado = { pedido: "", prazo: "", nome: "", email: "", mensagem: "" };
const SEM_PEDIDO = "Outro assunto";

function ler(dados: FormData): Anotado {
  const texto = (campo: string) => String(dados.get(campo) ?? "").trim();
  return {
    pedido: texto("pedido"),
    prazo: texto("prazo"),
    nome: texto("name"),
    email: texto("email"),
    mensagem: texto("message"),
  };
}

function conferir({ pedido, nome, email, mensagem }: Anotado): Erros {
  const erros: Erros = {};
  if (!nome) erros.name = ["Escreva o seu nome.", "Write your name."];
  if (!email)
    erros.email = [
      "Escreva o seu e-mail para eu poder responder.",
      "Write your email so I can reply.",
    ];
  else if (!/^\S+@\S+\.\S+$/.test(email))
    erros.email = [
      "Confira o e-mail. O formato é nome@exemplo.com.",
      "Check the email. The format is name@example.com.",
    ];
  if (!mensagem && !pedido)
    erros.message = [
      "Marque do que você precisa ou escreva a mensagem.",
      "Choose what you need or write a message.",
    ];
  else if (!mensagem && pedido === SEM_PEDIDO)
    erros.message = ["Escreva a mensagem.", "Write the message."];
  return erros;
}

const estiloCampo =
  "mt-2 block w-full rounded-lg border-2 border-balcao bg-campo px-4 py-3 text-lg aria-invalid:border-terracota";

function Escolha({ legenda, nome, opcoes }: { legenda: string; nome: string; opcoes: Texto[] }) {
  const { t } = useIdioma();

  return (
    <fieldset>
      <legend className="font-semibold">{legenda}</legend>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {opcoes.map((opcao) => (
          <label
            key={opcao[0]}
            className="botao flex min-h-11 cursor-pointer items-center rounded-lg border-2 border-balcao bg-campo px-4 font-medium has-checked:border-cafe has-checked:bg-cafe has-checked:text-papel has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-terracota"
          >
            <input type="radio" name={nome} value={opcao[0]} className="sr-only" />
            {t(...opcao)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** O pedido vai sendo montado no formulário e sai impresso na comanda ao lado. */
export function FormularioContato() {
  const { t, ingles } = useIdioma();
  const [erros, setErros] = useState<Erros>({});
  const [envio, setEnvio] = useState<"parado" | "enviando" | "enviado" | "falhou">("parado");
  const [anotado, setAnotado] = useState(VAZIO);
  const enviada = envio === "enviado";

  function anotar(evento: FormEvent<HTMLFormElement>) {
    setAnotado(ler(new FormData(evento.currentTarget)));
    if (enviada) setEnvio("parado");
    // Marcar um pedido também resolve a falta da mensagem
    if ((evento.target as HTMLInputElement).name === "pedido" && erros.message)
      setErros({ ...erros, message: undefined });
  }

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (envio === "enviando") return;

    const formulario = evento.currentTarget;
    const dados = new FormData(formulario);
    const lido = ler(dados);
    const novos = conferir(lido);
    setErros(novos);
    const [primeiro] = Object.keys(novos);
    if (primeiro) {
      setEnvio("parado");
      formulario.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus();
      return;
    }

    const lingua = ingles ? " (em inglês)" : "";
    dados.set("_subject", `Portfólio: ${lido.pedido || "mensagem"}, de ${lido.nome}${lingua}`);
    setEnvio("enviando");
    try {
      const resposta = await fetch(ENDERECO, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: dados,
      });
      if (!resposta.ok) throw new Error(`Resposta ${resposta.status}`);
      formulario.reset();
      setEnvio("enviado");
    } catch {
      setEnvio("falhou");
    }
  }

  /** O que liga cada campo ao seu erro. */
  const ligar = (campo: Campo, dica?: string) => ({
    id: campo,
    name: campo,
    className: estiloCampo,
    "aria-invalid": Boolean(erros[campo]),
    "aria-describedby":
      [dica, erros[campo] && `erro-${campo}`].filter(Boolean).join(" ") || undefined,
    onChange: () => erros[campo] && setErros({ ...erros, [campo]: undefined }),
  });
  const mostrarErro = (campo: Campo) => {
    const erro = erros[campo];
    return (
      erro && (
        <p id={`erro-${campo}`} className="mt-2 font-medium text-erro">
          {t(...erro)}
        </p>
      )
    );
  };

  const { pedido } = enviada ? VAZIO : anotado;
  const dica = pedidos.find(({ nome }) => nome[0] === pedido)?.dica;

  return (
    <form
      noValidate
      onSubmit={enviar}
      onInput={anotar}
      className="grid gap-x-14 rounded-xl bg-papel p-5 sm:p-8 lg:grid-cols-[1fr_24rem] lg:grid-rows-[auto_1fr] lg:p-12"
    >
      <div>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t("Monte o seu pedido", "Put your order together")}
        </h2>
        <div className="mt-8 grid gap-7">
          <Escolha
            legenda={t("Do que você precisa?", "What do you need?")}
            nome="pedido"
            opcoes={pedidos.map((p) => p.nome)}
          />
          <Escolha legenda={t("Para quando?", "By when?")} nome="prazo" opcoes={prazos} />
          <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="font-semibold">
                {t("Nome", "Name")}
              </label>
              <input type="text" autoComplete="name" {...ligar("name")} />
              {mostrarErro("name")}
            </div>
            <div>
              <label htmlFor="email" className="font-semibold">
                {t("E-mail", "Email")}
              </label>
              <input type="email" autoComplete="email" {...ligar("email")} />
              {mostrarErro("email")}
            </div>
          </div>
          <div>
            <label htmlFor="message" className="font-semibold">
              {t("Mensagem", "Message")}
              {pedido && pedido !== SEM_PEDIDO && t(" (opcional)", " (optional)")}
            </label>
            {dica && (
              <p id="dica-message" className="mt-1 text-canela">
                {t(...dica)}
              </p>
            )}
            <textarea rows={5} {...ligar("message", dica && "dica-message")} />
            {mostrarErro("message")}
          </div>
          {/* Isca para robôs: o Formspree descarta o envio quando vem preenchida */}
          <input type="text" name="_gotcha" tabIndex={-1} aria-hidden="true" className="hidden" />
        </div>
      </div>
      <div className="mt-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-1">
        <Comanda anotado={anotado} enviada={enviada} />
      </div>
      <div className="mt-8">
        <button
          type="submit"
          aria-disabled={envio === "enviando"}
          className="botao min-h-12 w-full rounded-lg bg-cafe px-6 font-semibold text-papel hover:bg-canela aria-disabled:opacity-70 sm:w-auto"
        >
          {envio === "enviando" ? t("Enviando…", "Sending…") : t("Enviar pedido", "Send order")}
        </button>
        <div aria-live="polite">
          {enviada && (
            <p className="chega mt-5 rounded-lg bg-folha p-4 font-medium text-papel">
              {t(
                "Pedido enviado. A resposta vai para o e-mail que você informou.",
                "Order sent. The reply will go to the email you gave.",
              )}
            </p>
          )}
          {envio === "falhou" && (
            <p className="chega mt-5 rounded-lg bg-erro-fundo p-4 leading-relaxed">
              {t(
                "Não deu para enviar, mas o texto continua aqui. Tente de novo ou escreva para",
                "It couldn't be sent, but your text is still here. Try again or write to",
              )}{" "}
              <a href={`mailto:${contatos.email}`} className="font-semibold underline">
                {contatos.email}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
