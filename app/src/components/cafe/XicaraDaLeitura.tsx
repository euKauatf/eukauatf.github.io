import { useIdioma } from "../../hooks/useIdioma";

/** Volta ao topo. Enche conforme a página é lida e, no fim, solta vapor. */
export function XicaraDaLeitura() {
  const { t } = useIdioma();
  function subir() {
    const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: 0, behavior: semMovimento ? "instant" : "smooth" });
    document.getElementById("conteudo")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      onClick={subir}
      aria-label={t("Voltar ao topo", "Back to top")}
      title={t("Voltar ao topo", "Back to top")}
      className="xicara-da-leitura fixed right-3 bottom-3 z-10 size-13 rounded-full border-2 border-cafe bg-papel lg:right-5 lg:bottom-5 lg:size-15"
    >
      <svg viewBox="0 0 48 48" className="block size-full" aria-hidden="true">
        <defs>
          <clipPath id="dentro-da-xicara">
            <path d="M12 20h20v9a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z" />
          </clipPath>
        </defs>
        <g className="vapor-da-leitura" fill="none" stroke="var(--color-balcao)" strokeWidth="2.2" strokeLinecap="round">
          <path d="M18.5 8c-2 2.2 2 3.8 0 6.5" />
          <path d="M25.5 8c-2 2.2 2 3.8 0 6.5" />
        </g>
        <g clipPath="url(#dentro-da-xicara)">
          <path
            className="nivel-da-leitura"
            d="M-8 21c5-2.5 9 2.5 14 0s9 2.5 14 0 9 2.5 14 0 9 2.5 14 0V60H-8z"
            fill="var(--color-cafezinho)"
          />
        </g>
        <g fill="none" stroke="var(--color-cafe)" strokeWidth="2.6" strokeLinejoin="round">
          <path d="M12 20h20v9a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z" />
          <path d="M32 23h2.5a4 4 0 0 1 0 8H32" />
        </g>
      </svg>
    </button>
  );
}
