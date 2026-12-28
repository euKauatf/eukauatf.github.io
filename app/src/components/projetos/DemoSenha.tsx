import { useId, useRef, useState, type FormEvent } from "react";
import type { Texto } from "../../data/paginas";
import { useIdioma } from "../../hooks/useIdioma";
import { conferirSenha, gerarHash } from "../../utils/senhas";

const LIMITE = 10;
const UM_MINUTO = 60_000;

const SENHA = "cafe-coado";
// Gerado pela própria API para a senha acima: dotnet run -- --hash "cafe-coado"
const SALVO = "210000.fTBWkRvPr0NC0KKRYVkqwA==.OlM3bjS/dWpCpHLTiAqoVrQbxkKpC83k0/sheq3VJP4=";

const respostas: Record<200 | 401 | 429, Texto> = {
  200: ["Entrou. A conta deu o mesmo resultado.", "Logged in. The calculation gave the same result."],
  401: ["Login ou senha incorretos.", "Wrong login or password."],
  429: [
    "Muitas tentativas. Espere um minuto e tente de novo.",
    "Too many attempts. Wait a minute and try again.",
  ],
};

const campo = "mt-2 h-12 w-full rounded-lg border-2 border-balcao bg-papel px-4 text-lg";
const botao = "botao min-h-12 shrink-0 rounded-lg bg-cafe px-6 font-semibold text-papel hover:bg-canela";

/** Guarda e confere uma senha do mesmo jeito que a API em C#. */
export function DemoSenha() {
  const { t, codigo: lingua } = useIdioma();
  const id = useId();
  const [senha, setSenha] = useState(SENHA);
  const [salvo, setSalvo] = useState(SALVO);
  const [tentativa, setTentativa] = useState("");
  const [resposta, setResposta] = useState<{ codigo: keyof typeof respostas; vez: number }>();
  const janela = useRef({ inicio: 0, tentativas: 0 });

  async function guardar(evento: FormEvent) {
    evento.preventDefault();
    setSalvo(await gerarHash(senha));
    setResposta(undefined);
  }

  async function entrar(evento: FormEvent) {
    evento.preventDefault();
    const agora = Date.now();
    if (agora - janela.current.inicio > UM_MINUTO) janela.current = { inicio: agora, tentativas: 0 };
    janela.current.tentativas += 1;

    const codigo =
      janela.current.tentativas > LIMITE ? 429 : (await conferirSenha(tentativa, salvo)) ? 200 : 401;
    setResposta({ codigo, vez: agora });
  }

  const [voltas, sal, resultado] = salvo.split(".");
  const partes = [
    [t("Voltas da conta", "Calculation rounds"), Number(voltas).toLocaleString(lingua)],
    [t("Sal sorteado", "Random salt"), sal],
    [t("Resultado", "Result"), resultado],
  ];

  return (
    <div>
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="grid gap-8">
          <form onSubmit={guardar}>
            <label htmlFor={`${id}-senha`} className="font-semibold">
              {t("Invente uma senha", "Make up a password")}
            </label>
            <div className="flex flex-wrap items-end gap-3 sm:flex-nowrap">
              <input
                id={`${id}-senha`}
                required
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                value={senha}
                onChange={(evento) => setSenha(evento.target.value)}
                className={campo}
              />
              <button className={botao}>{t("Guardar", "Save")}</button>
            </div>
          </form>

          <form onSubmit={entrar}>
            <label htmlFor={`${id}-tentativa`} className="font-semibold">
              {t("Agora tente entrar com ela", "Now try to log in with it")}
            </label>
            <div className="flex flex-wrap items-end gap-3 sm:flex-nowrap">
              <input
                id={`${id}-tentativa`}
                required
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                value={tentativa}
                onChange={(evento) => setTentativa(evento.target.value)}
                className={campo}
              />
              <button className={botao}>{t("Entrar", "Log in")}</button>
            </div>
            <div className="mt-4 min-h-21 rounded-lg bg-papel px-4 py-3" aria-live="polite">
              <p className="text-canela">{t("Resposta da API", "API response")}</p>
              {resposta ? (
                <p key={resposta.vez} className="valor-novo mt-0.5 font-semibold">
                  {resposta.codigo}: {t(...respostas[resposta.codigo])}
                </p>
              ) : (
                <p className="mt-0.5">
                  {t("Ninguém tentou entrar ainda.", "No one has tried to log in yet.")}
                </p>
              )}
            </div>
          </form>
        </div>

        <div className="dia overflow-hidden rounded-xl border border-[#dcdce6] bg-white text-[#1d1d1b]">
          <h3 className="bg-[#3b4cca] px-5 py-4 text-lg font-bold text-white sm:px-8">
            {t("O que fica no banco", "What goes into the database")}
          </h3>
          <dl className="grid gap-4 p-5 sm:px-8 sm:py-6">
            {partes.map(([rotulo, valor]) => (
              <div key={rotulo}>
                <dt className="text-[#55555f]">{rotulo}</dt>
                <dd key={valor} className="valor-novo font-mono font-semibold break-all">
                  {valor}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="mt-5 text-canela">
        {t(
          "A conta roda no seu navegador e nada é enviado. Mesmo assim, não use uma senha sua.",
          "The calculation runs in your browser and nothing is sent. Even so, don’t use one of your own passwords.",
        )}
      </p>
    </div>
  );
}
