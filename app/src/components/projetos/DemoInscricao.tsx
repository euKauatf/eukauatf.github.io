import { useRef, useState } from "react";

type Situacao = "livre" | "pendente" | "contemplado";
type Filtro = "todos" | "pendente" | "contemplado";

const atividades = [
  { nome: "Oficina de fotografia", horario: "Terça, 13:00", local: "Sala 4" },
  { nome: "Oficina de robótica", horario: "Terça, 13:00", local: "Laboratório 2" },
  { nome: "Palestra sobre energia solar", horario: "Quinta, 15:00", local: "Auditório" },
];

const filtros: { valor: Filtro; texto: string }[] = [
  { valor: "todos", texto: "Todos" },
  { valor: "pendente", texto: "Pendentes" },
  { valor: "contemplado", texto: "Selecionados" },
];

const aparencia: Record<Situacao, { rotulo: string; acao: string }> = {
  livre: { rotulo: "", acao: "Participar" },
  pendente: { rotulo: "Pendente", acao: "Sair do sorteio" },
  contemplado: { rotulo: "Contemplado", acao: "Sair do evento" },
};

const inicio: Situacao[] = ["livre", "livre", "livre"];

/** Versão simplificada: uma vaga por horário, na ordem da lista. */
function sortear(situacoes: Situacao[]) {
  const ocupados = new Set(
    atividades.filter((_, i) => situacoes[i] === "contemplado").map((a) => a.horario),
  );

  return situacoes.map((situacao, i): Situacao => {
    if (situacao !== "pendente") return situacao;
    if (ocupados.has(atividades[i].horario)) return "livre";
    ocupados.add(atividades[i].horario);
    return "contemplado";
  });
}

export function DemoInscricao() {
  const [situacoes, setSituacoes] = useState(inicio);
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [aviso, setAviso] = useState("Escolha as atividades e faça o sorteio.");
  const filtroAtivo = useRef<HTMLButtonElement>(null);

  function alternar(indice: number) {
    const entrou = situacoes[indice] === "livre";
    setSituacoes(situacoes.map((s, i) => (i === indice ? (entrou ? "pendente" : "livre") : s)));
    setAviso(
      entrou
        ? `Inscrição feita em ${atividades[indice].nome}. Aguarde o sorteio.`
        : `Você saiu de ${atividades[indice].nome}.`,
    );
    // A linha some da lista filtrada, então o foco volta para o filtro.
    if (filtro !== "todos") filtroAtivo.current?.focus();
  }

  function fazerSorteio() {
    if (!situacoes.includes("pendente")) {
      setAviso("Inscreva-se em uma atividade antes do sorteio.");
      return;
    }

    const resultado = sortear(situacoes);
    const perdida = situacoes.findIndex((s, i) => s === "pendente" && resultado[i] === "livre");
    setSituacoes(resultado);
    setFiltro("todos");
    setAviso(
      perdida === -1
        ? "Sorteio feito. Você conseguiu vaga em tudo o que escolheu."
        : `Sorteio feito. ${atividades[perdida].nome} ficou de fora, porque você já tem vaga no mesmo horário.`,
    );
  }

  const visiveis = atividades
    .map((atividade, indice) => ({ ...atividade, indice, situacao: situacoes[indice] }))
    .filter(({ situacao }) => filtro === "todos" || situacao === filtro);

  return (
    <div>
      <div className="dia rounded-xl bg-white p-5 text-[#1f2937] sm:p-8">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar atividades">
          {filtros.map(({ valor, texto }) => (
            <button
              key={valor}
              ref={filtro === valor ? filtroAtivo : undefined}
              type="button"
              aria-pressed={filtro === valor}
              onClick={() => setFiltro(valor)}
              className="botao min-h-11 rounded-lg bg-[#ecfdf5] px-4 font-semibold text-[#065f46] aria-pressed:bg-[#047857] aria-pressed:text-white"
            >
              {texto}
            </button>
          ))}
        </div>

        <ul className="mt-6 min-h-60">
          {visiveis.map(({ nome, horario, local, indice, situacao }) => {
            const { rotulo, acao } = aparencia[situacao];
            return (
              <li
                key={nome}
                className="grid items-center gap-x-6 gap-y-3 border-b border-[#d1fae5] py-4 last:border-0 sm:grid-cols-[1fr_8rem_10rem]"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#065f46]">{nome}</h3>
                  <p>
                    {horario}, {local}
                  </p>
                </div>
                <p className={rotulo ? "font-semibold" : "hidden sm:block"}>
                  {rotulo && (
                    <span key={rotulo} className="valor-novo -mx-1 rounded px-1">
                      {rotulo}
                    </span>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => alternar(indice)}
                  className={`botao min-h-11 rounded-lg border-2 border-[#047857] px-4 font-semibold ${
                    situacao === "livre" ? "bg-[#047857] text-white" : "text-[#065f46]"
                  }`}
                >
                  {acao}
                  <span className="sr-only">: {nome}</span>
                </button>
              </li>
            );
          })}
          {visiveis.length === 0 && (
            <li className="py-10 text-center">Nenhuma atividade aqui por enquanto.</li>
          )}
        </ul>

        <div className="mt-4 flex flex-col gap-4 border-t border-[#d1fae5] pt-6 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={fazerSorteio}
            className="botao min-h-12 shrink-0 rounded-lg bg-[#1f2937] px-6 font-semibold text-white"
          >
            Fazer o sorteio
          </button>
          <p role="status" className="min-h-12 content-center">
            {aviso}
          </p>
        </div>
      </div>
      <p className="mt-4 text-canela">
        Demonstração com atividades de exemplo e sorteio simulado. Nada é enviado.
      </p>
    </div>
  );
}
