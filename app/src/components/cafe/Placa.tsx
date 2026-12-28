import { useIdioma } from "../../hooks/useIdioma";

export function Placa({ className = "" }: { className?: string }) {
  const { t } = useIdioma();

  return (
    <p className={`w-fit origin-top placa ${className}`}>
      <svg viewBox="0 0 120 32" className="mx-auto block h-8 w-30" aria-hidden="true">
        <path d="M60 0 18 32M60 0l42 32" stroke="var(--color-cafe)" strokeWidth="2" />
      </svg>
      <span className="block rounded-md bg-folha px-4 py-2 font-semibold text-papel">
        {t("Aberto a vagas e freelas", "Open to jobs and freelance")}
      </span>
    </p>
  );
}
