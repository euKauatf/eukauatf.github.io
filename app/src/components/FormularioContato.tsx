import { useState, type FormEvent } from "react";
import { contatos } from "../data/contatos";
import { pedidos, prazos } from "../data/pedidos";
import { Comanda, type Anotado } from "./cafe/Comanda";

const ENDERECO = "https://formspree.io/f/xkoadjlw";

type Campo = "name" | "email" | "message";
type Erros = Partial<Record<Campo, string>>;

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
  if (!nome) erros.name = "Escreva o seu nome.";
  if (!email) erros.email = "Escreva o seu e-mail para eu poder responder.";
  else if (!/^\S+@\S+\.\S+$/.test(email))
    erros.email = "Confira o e-mail. O formato é nome@exemplo.com.";
  if (!mensagem && !pedido) erros.message = "Marque do que você precisa ou escreva a mensagem.";
  else if (!mensagem && pedido === SEM_PEDIDO) erros.message = "Escreva a mensagem.";
  return erros;
}

const estiloCampo =
  "mt-2 block w-full rounded-lg border-2 border-balcao bg-white px-4 py-3 text-lg aria-invalid:border-terracota";

function Escolha({ legenda, nome, opcoes }: { legenda: string; nome: string; opcoes: string[] }) {
  return (
    <fieldset>
      <legend className="font-semibold">{legenda}</legend>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {opcoes.map((opcao) => (
          <label
            key={opcao}
            className="botao flex min-h-11 cursor-pointer items-center rounded-lg border-2 border-balcao bg-white px-4 font-medium has-checked:border-cafe has-checked:bg-cafe has-checked:text-papel has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-terracota"
          >
            <input type="radio" name={nome} value={opcao} className="sr-only" />
            {opcao}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** O pedido vai sendo montado no formulário e sai impresso na comanda ao lado. */
export function FormularioContato() {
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

    dados.set("_subject", `Portfólio: ${lido.pedido || "mensagem"}, de ${lido.nome}`);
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
  const mostrarErro = (campo: Campo) =>
    erros[campo] && (
      <p id={`erro-${campo}`} className="mt-2 font-medium text-[#9c3f2d]">
        {erros[campo]}
      </p>
    );

  const { pedido } = enviada ? VAZIO : anotado;
  const dica = pedidos.find(({ nome }) => nome === pedido)?.dica;

  return (
    <form
      noValidate
      onSubmit={enviar}
      onInput={anotar}
      className="grid gap-x-14 rounded-xl bg-papel p-5 sm:p-8 lg:grid-cols-[1fr_24rem] lg:grid-rows-[auto_1fr] lg:p-12"
    >
      <div>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Monte o seu pedido</h2>
        <div className="mt-8 grid gap-7">
          <Escolha legenda="Do que você precisa?" nome="pedido" opcoes={pedidos.map((p) => p.nome)} />
          <Escolha legenda="Para quando?" nome="prazo" opcoes={prazos} />
          <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="font-semibold">
                Nome
              </label>
              <input type="text" autoComplete="name" {...ligar("name")} />
              {mostrarErro("name")}
            </div>
            <div>
              <label htmlFor="email" className="font-semibold">
                E-mail
              </label>
              <input type="email" autoComplete="email" {...ligar("email")} />
              {mostrarErro("email")}
            </div>
          </div>
          <div>
            <label htmlFor="message" className="font-semibold">
              Mensagem{pedido && pedido !== SEM_PEDIDO && " (opcional)"}
            </label>
            {dica && (
              <p id="dica-message" className="mt-1 text-canela">
                {dica}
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
          {envio === "enviando" ? "Enviando…" : "Enviar pedido"}
        </button>
        <div aria-live="polite">
          {enviada && (
            <p className="chega mt-5 rounded-lg bg-folha p-4 font-medium text-papel">
              Pedido enviado. A resposta vai para o e-mail que você informou.
            </p>
          )}
          {envio === "falhou" && (
            <p className="chega mt-5 rounded-lg bg-[#f8ddd4] p-4 leading-relaxed">
              Não deu para enviar, mas o texto continua aqui. Tente de novo ou escreva para{" "}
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
