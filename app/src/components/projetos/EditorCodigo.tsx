import type { KeyboardEvent } from "react";

const PARTES =
  /('[^'\n]*'|"[^"\n]*"|`[^`]*`|\/\/.*|\b(?:function|if|else|return|while|for|of|const|let|switch|case|default|typeof|true|false|null|undefined|number)\b)/;

export function Colorido({ texto }: { texto: string }) {
  return texto.split(PARTES).map((parte, i) => {
    if (i % 2 === 0) return parte;
    const cor = /^['"`]/.test(parte)
      ? "text-[#a8e28a]"
      : parte.startsWith("//")
        ? "text-[#9aa7bd]"
        : "text-[#cba6ff]";
    return (
      <span key={i} className={cor}>
        {parte}
      </span>
    );
  });
}

/** Troca a seleção mantendo o desfazer (Ctrl+Z) do navegador. */
function inserir(campo: HTMLTextAreaElement, texto: string) {
  if (document.execCommand("insertText", false, texto)) return;
  campo.setRangeText(texto, campo.selectionStart, campo.selectionEnd, "end");
  campo.dispatchEvent(new Event("input", { bubbles: true }));
}

interface Props {
  rotulo: string;
  valor: string;
  aoMudar: (valor: string) => void;
  aoRodar: () => void;
}

/** Campo de texto comum por baixo e o mesmo código colorido por cima, alinhados letra a letra. */
export function EditorCodigo({ rotulo, valor, aoMudar, aoRodar }: Props) {
  function teclar(evento: KeyboardEvent<HTMLTextAreaElement>) {
    if (evento.nativeEvent.isComposing) return;
    const campo = evento.currentTarget;
    const inicio = campo.selectionStart;
    const linha = campo.value.slice(campo.value.lastIndexOf("\n", inicio - 1) + 1, inicio);

    if (evento.key === "Enter" && (evento.ctrlKey || evento.metaKey)) {
      evento.preventDefault();
      aoRodar();
    } else if (evento.key === "Enter" && !evento.shiftKey) {
      // A linha nova começa alinhada com a de cima
      evento.preventDefault();
      const recuo = linha.match(/^ */)![0] + (linha.trimEnd().endsWith("{") ? "  " : "");
      const espacos = campo.value.slice(campo.selectionEnd).match(/^ */)![0].length;
      campo.setSelectionRange(inicio, campo.selectionEnd + espacos);
      inserir(campo, `\n${recuo}`);
    } else if (evento.key === "}" && inicio === campo.selectionEnd && /^( {2})+$/.test(linha)) {
      evento.preventDefault();
      campo.setSelectionRange(inicio - 2, inicio);
      inserir(campo, "}");
    }
  }

  return (
    <div className="editor grid *:col-start-1 *:row-start-1 *:wrap-anywhere *:whitespace-pre-wrap">
      <textarea
        aria-label={rotulo}
        value={valor}
        onChange={(evento) => aoMudar(evento.target.value)}
        onKeyDown={teclar}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        className="block h-full w-full resize-none overflow-hidden bg-transparent text-transparent caret-white outline-none selection:bg-[#2c4f7c] selection:text-transparent"
      />
      <pre aria-hidden="true" className="pointer-events-none font-[inherit]">
        <Colorido texto={valor} />
        {"\n"}
      </pre>
    </div>
  );
}
