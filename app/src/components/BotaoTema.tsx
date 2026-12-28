import { useEffect, useSyncExternalStore } from "react";
import { acompanharTema, aoMudarTema, temaAtual, trocarTema } from "../utils/tema";
import { useIdioma } from "../hooks/useIdioma";

export function BotaoTema({ className = "" }: { className?: string }) {
  const { t } = useIdioma();
  const escuro = useSyncExternalStore(aoMudarTema, temaAtual) === "escuro";
  useEffect(acompanharTema, []);

  return (
    <button
      type="button"
      aria-label={t("Modo escuro", "Dark mode")}
      aria-pressed={escuro}
      title={
        escuro
          ? t("Mudar para o modo claro", "Switch to light mode")
          : t("Mudar para o modo escuro", "Switch to dark mode")
      }
      onClick={(evento) => trocarTema(evento.currentTarget)}
      className={`botao grid size-11 place-items-center rounded-full ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {escuro ? (
          <>
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
          </>
        ) : (
          // Lua em forma de croissant
          <>
            <path d="M20.5 14.6A8.8 8.8 0 1 1 9.9 3.4a7.2 7.2 0 0 0 10.6 11.2z" />
            <path d="M8.4 9.2 4.3 7.9M9.4 13.4l-3.6 3.5M13 16.2l-.6 4.6" />
          </>
        )}
      </svg>
    </button>
  );
}
