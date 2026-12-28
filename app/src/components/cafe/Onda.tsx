/** Borda ondulada de uma seção creme. Fica por cima da seção vizinha; a seção precisa ser "relative". */
export function Onda({ lado }: { lado: "topo" | "base" }) {
  return (
    <div
      aria-hidden="true"
      className={`onda pointer-events-none absolute inset-x-0 z-0 h-8 overflow-clip lg:h-11 ${
        lado === "topo" ? "bottom-full -mb-px" : "top-full -mt-px -scale-y-100"
      }`}
    />
  );
}
