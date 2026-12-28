import { Grao } from "./cafe/Grao";

/** Título das seções: o grão chega rolando e o nome sai de trás dele. */
export function TituloComGrao({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      className="titulo-secao flex items-center gap-3 text-4xl font-bold tracking-tight sm:text-5xl"
    >
      <Grao className="titulo-grao h-9 shrink-0 sm:h-11" />
      <span className="overflow-clip py-1">
        <span className="titulo-nome block">{children}</span>
      </span>
    </h2>
  );
}
