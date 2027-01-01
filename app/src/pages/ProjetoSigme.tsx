import programacao from "@/assets/images/projetos/sigme.webp";
import modoEscuro from "@/assets/images/projetos/sigme-escuro.webp";
import { DemoInscricao } from "../components/projetos/DemoInscricao";
import {
  BotaoProjeto,
  Ficha,
  FaixaCreme,
  FimProjeto,
  TituloSecao,
  TopoProjeto,
} from "../components/projetos/PaginaProjeto";
import { useIdioma } from "../hooks/useIdioma";
import { usePagina } from "../hooks/usePagina";

export default function ProjetoSigme() {
  usePagina("/projetos/sigme");
  const { t, codigo } = useIdioma();

  return (
    <article>
      <TopoProjeto
        nome="SIGME"
        resumo={t(
          "Inscrições, sorteio de vagas e presença por QR Code para a Expocanp, o evento acadêmico do IFRJ em Pinheiral.",
          "Sign-ups, a draw for spots and QR code attendance for Expocanp, the academic event at IFRJ, a public school in Pinheiral, Brazil.",
        )}
        imagem={{
          src: programacao,
          alt: t(
            "Programação da Expocanp no SIGME, com filtros por dia e um botão para participar de cada atividade",
            "Expocanp schedule in SIGME, with filters by day and a button to join each activity",
          ),
          largura: 1100,
          altura: 625,
        }}
      >
        <BotaoProjeto href="https://github.com/euKauatf/tccSIGME">
          {t("Ver o código", "See the code")}
        </BotaoProjeto>
      </TopoProjeto>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-x-14 gap-y-10 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>
              {t("As vagas eram sorteadas à mão", "The spots were drawn by hand")}
            </TituloSecao>
            <p className="mt-5 text-lg leading-relaxed">
              {t(
                "Os alunos se inscreviam nas palestras e oficinas pelo Google Forms. Quando faltava vaga, a comissão sorteava e remanejava um por um. A presença era marcada em papel.",
                "Students signed up for talks and workshops through Google Forms. When there were not enough spots, the committee held a draw and moved people around one by one. Attendance was taken on paper.",
              )}
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              {t(
                "O SIGME juntou tudo em um sistema, feito para essa comissão como projeto final do nosso curso técnico. O IFRJ já usou o SIGME com cerca de 340 alunos.",
                "SIGME brought everything into one system, made for that committee as the final project of our technical course. IFRJ has used SIGME with about 340 students.",
              )}
            </p>
          </div>
          <Ficha
            itens={[
              [t("Minha parte", "My part"), t("Front-end", "Front end")],
              [t("Equipe", "Team"), t("Seis pessoas, três no código", "Six people, three coding")],
              [t("Período", "Period"), t("Junho a novembro de 2025", "June to November 2025")],
              [
                t("Tecnologias", "Technologies"),
                "React, TypeScript, Tailwind CSS, Laravel, PostgreSQL",
              ],
            ]}
          />
        </section>
      </div>

      <FaixaCreme>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <TituloSecao>{t("Da inscrição ao resultado", "From sign-up to result")}</TituloSecao>
          <p className="mt-5 mb-10 max-w-[40rem] text-lg leading-relaxed">
            {t(
              "Entre nas duas oficinas de terça e faça o sorteio. Elas são no mesmo horário, então o sorteio só dá vaga em uma.",
              "Join both Tuesday workshops and run the draw. They're at the same time, so the draw only gives you a spot in one.",
            )}
          </p>
          <DemoInscricao key={codigo} />
        </div>
      </FaixaCreme>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid items-center gap-x-14 gap-y-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="max-w-[40rem]">
            <TituloSecao>{t("O que eu fiz", "What I did")}</TituloSecao>
            <ul className="mt-6 grid gap-5 text-lg leading-relaxed">
              <li>
                <strong>{t("A programação,", "The schedule,")}</strong>{" "}
                {t(
                  "com filtro por dia e por situação, e a inscrição em cada atividade.",
                  "with filters by day and status, and sign-up for each activity.",
                )}
              </li>
              <li>
                <strong>{t("O cadastro de eventos,", "The event form,")}</strong>{" "}
                {t(
                  "que busca palestrante e local e confere vagas e horários antes do envio.",
                  "which looks up speakers and rooms and checks spots and times before sending.",
                )}
              </li>
              <li>
                <strong>{t("Os avisos e as confirmações,", "The notices and confirmations,")}</strong>{" "}
                {t(
                  "no lugar das janelas padrão do navegador.",
                  "replacing the browser's default dialogs.",
                )}
              </li>
              <li>
                <strong>{t("O modo escuro", "Dark mode")}</strong>{" "}
                {t("e a adaptação das telas ao celular.", "and adapting the screens to phones.")}
              </li>
            </ul>
            <p className="mt-6 text-lg leading-relaxed text-canela">
              {t(
                "A API, com o sorteio, ficou com os meus colegas. Eles também fizeram partes do front-end, como o scanner de presença.",
                "My teammates built the API, including the draw. They also made parts of the front end, such as the attendance scanner.",
              )}
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border-8 border-creme sm:border-[12px]">
            <img
              src={modoEscuro}
              width={1100}
              height={625}
              loading="lazy"
              alt={t(
                "Programação do SIGME no modo escuro, com uma vaga garantida e um sorteio pendente, em dados de exemplo",
                "SIGME schedule in dark mode, with one confirmed spot and one pending draw, using sample data",
              )}
              className="block h-auto w-full"
            />
          </div>
        </section>

        <FimProjeto titulo={t("O que eu faria diferente", "What I would do differently")}>
          <p>
            {t(
              "Quem não consegue a vaga volta a ver só o botão “Participar”, sem explicação. Hoje eu mostraria “Não contemplado” e o motivo na própria atividade, para o aluno entender o que aconteceu.",
              "Students who don’t get a spot just see the “Join” button again, with no explanation. Today I would show “Not selected” and the reason on the activity itself, so they understand what happened.",
            )}
          </p>
        </FimProjeto>
      </div>
    </article>
  );
}
