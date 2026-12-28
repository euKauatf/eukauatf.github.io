import { useRef, useState } from "react";
import type { Texto } from "../../data/paginas";
import { useIdioma } from "../../hooks/useIdioma";

type Situacao = "livre" | "pendente" | "contemplado";
type Filtro = "todos" | "pendente" | "contemplado";

const atividades: { nome: Texto; horario: Texto; local: Texto }[] = [
  {
    nome: ["Oficina de fotografia", "Photography workshop"],
    horario: ["Terça, 13:00", "Tuesday, 1 pm"],
    local: ["Sala 4", "Room 4"],
  },
  {
    nome: ["Oficina de robótica", "Robotics workshop"],
    horario: ["Terça, 13:00", "Tuesday, 1 pm"],
    local: ["Laboratório 2", "Lab 2"],
  },
  {
    nome: ["Palestra sobre energia solar", "Talk on solar energy"],
    horario: ["Quinta, 15:00", "Thursday, 3 pm"],
    local: ["Auditório", "Auditorium"],
  },
];

const filtros: { valor: Filtro; texto: Texto }[] = [
  { valor: "todos", texto: ["Todos", "All"] },
  { valor: "pendente", texto: ["Pendentes", "Pending"] },
  { valor: "contemplado", texto: ["Selecionados", "Selected"] },
];

const aparencia: Record<Situacao, { rotulo?: Texto; acao: Texto }> = {
  livre: { acao: ["Participar", "Join"] },
  pendente: { rotulo: ["Pendente", "Pending"], acao: ["Sair do sorteio", "Leave the draw"] },
  contemplado: { rotulo: ["Contemplado", "Selected"], acao: ["Sair do evento", "Leave the event"] },
};

const inicio: Situacao[] = ["livre", "livre", "livre"];

/** Versão simplificada: uma vaga por horário, na ordem da lista. */
function sortear(situacoes: Situacao[]) {
  const ocupados = new Set(
    atividades.filter((_, i) => situacoes[i] === "contemplado").map((a) => a.horario[0]),
  );

  return situacoes.map((situacao, i): Situacao => {
    if (situacao !== "pendente") return situacao;
    if (ocupados.has(atividades[i].horario[0])) return "livre";
    ocupados.add(atividades[i].horario[0]);
    return "contemplado";
  });
}

export function DemoInscricao() {
  const { t } = useIdioma();
  const [situacoes, setSituacoes] = useState(inicio);
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [aviso, setAviso] = useState(
    t("Escolha as atividades e faça o sorteio.", "Choose your activities and run the draw."),
  );
  const filtroAtivo = useRef<HTMLButtonElement>(null);

  function alternar(indice: number) {
    const entrou = situacoes[indice] === "livre";
    const nome = t(...atividades[indice].nome);
    setSituacoes(situacoes.map((s, i) => (i === indice ? (entrou ? "pendente" : "livre") : s)));
    setAviso(
      entrou
        ? t(
            `Inscrição feita em ${nome}. Aguarde o sorteio.`,
            `You signed up for: ${nome}. Wait for the draw.`,
          )
        : t(`Você saiu de ${nome}.`, `You left: ${nome}.`),
    );
    // A linha some da lista filtrada, então o foco volta para o filtro.
    if (filtro !== "todos") filtroAtivo.current?.focus();
  }

  function fazerSorteio() {
    if (!situacoes.includes("pendente")) {
      setAviso(
        t("Inscreva-se em uma atividade antes do sorteio.", "Join an activity before the draw."),
      );
      return;
    }

    const resultado = sortear(situacoes);
    const perdida = situacoes.findIndex((s, i) => s === "pendente" && resultado[i] === "livre");
    setSituacoes(resultado);
    setFiltro("todos");
    setAviso(
      perdida === -1
        ? t(
            "Sorteio feito. Você conseguiu vaga em tudo o que escolheu.",
            "Draw complete. You got a spot in everything you chose.",
          )
        : t(
            `Sorteio feito. ${atividades[perdida].nome[0]} ficou de fora, porque você já tem vaga no mesmo horário.`,
            `Draw complete. ${atividades[perdida].nome[1]} was left out, because you already have a spot at the same time.`,
          ),
    );
  }

  const visiveis = atividades
    .map(({ nome, horario, local }, indice) => ({
      nome: t(...nome),
      quando: `${t(...horario)}, ${t(...local)}`,
      indice,
      situacao: situacoes[indice],
    }))
    .filter(({ situacao }) => filtro === "todos" || situacao === filtro);

  return (
    <div>
      <div className="dia rounded-xl bg-white p-5 text-[#1f2937] sm:p-8">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label={t("Filtrar atividades", "Filter activities")}
        >
          {filtros.map(({ valor, texto }) => (
            <button
              key={valor}
              ref={filtro === valor ? filtroAtivo : undefined}
              type="button"
              aria-pressed={filtro === valor}
              onClick={() => setFiltro(valor)}
              className="botao min-h-11 rounded-lg bg-[#ecfdf5] px-4 font-semibold text-[#065f46] aria-pressed:bg-[#047857] aria-pressed:text-white"
            >
              {t(...texto)}
            </button>
          ))}
        </div>

        <ul className="mt-6 min-h-60">
          {visiveis.map(({ nome, quando, indice, situacao }) => {
            const { rotulo, acao } = aparencia[situacao];
            return (
              <li
                key={nome}
                className="grid items-center gap-x-6 gap-y-3 border-b border-[#d1fae5] py-4 last:border-0 sm:grid-cols-[1fr_8rem_10rem]"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#065f46]">{nome}</h3>
                  <p>{quando}</p>
                </div>
                <p className={rotulo ? "font-semibold" : "hidden sm:block"}>
                  {rotulo && (
                    <span key={rotulo[0]} className="valor-novo -mx-1 rounded px-1">
                      {t(...rotulo)}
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
                  {t(...acao)}
                  <span className="sr-only">: {nome}</span>
                </button>
              </li>
            );
          })}
          {visiveis.length === 0 && (
            <li className="py-10 text-center">
              {t("Nenhuma atividade aqui por enquanto.", "No activities here for now.")}
            </li>
          )}
        </ul>

        <div className="mt-4 flex flex-col gap-4 border-t border-[#d1fae5] pt-6 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={fazerSorteio}
            className="botao min-h-12 shrink-0 rounded-lg bg-[#1f2937] px-6 font-semibold text-white"
          >
            {t("Fazer o sorteio", "Run the draw")}
          </button>
          <p role="status" className="min-h-12 content-center">
            {aviso}
          </p>
        </div>
      </div>
      <p className="mt-4 text-canela">
        {t(
          "Demonstração com atividades de exemplo e sorteio simulado. Nada é enviado.",
          "Demo with sample activities and a simulated draw. Nothing is sent.",
        )}
      </p>
    </div>
  );
}
