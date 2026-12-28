export type Tema = "claro" | "escuro";

const raiz = document.documentElement;
const noite = matchMedia("(prefers-color-scheme: dark)");
const doAparelho = (): Tema => (noite.matches ? "escuro" : "claro");

// O primeiro tema é posto pelo script do index.html, antes de a página aparecer
export const temaAtual = (): Tema => (raiz.dataset.tema === "escuro" ? "escuro" : "claro");

export function aoMudarTema(avisar: () => void) {
  const observador = new MutationObserver(avisar);
  observador.observe(raiz, { attributeFilter: ["data-tema"] });
  return () => observador.disconnect();
}

/** O último tema pedido. A troca animada demora a aplicar, e um segundo clique não pode esperar. */
let pedido = temaAtual();

function aplicar(tema: Tema) {
  raiz.dataset.tema = tema;
  const creme = getComputedStyle(raiz).getPropertyValue("--color-creme").trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", creme);
}

function escolhido() {
  try {
    return localStorage.getItem("tema") as Tema | null;
  } catch {
    return null; // navegador que bloqueia o armazenamento
  }
}

/** Só guarda o que for diferente do aparelho: escolher o mesmo tema volta a acompanhar. */
function guardar(tema: Tema) {
  try {
    if (tema === doAparelho()) localStorage.removeItem("tema");
    else localStorage.setItem("tema", tema);
  } catch {
    // Sem armazenamento, a escolha vale até fechar a página
  }
}

/** Acompanha o aparelho e as outras abas. */
export function acompanharTema() {
  const conferir = () => {
    pedido = escolhido() ?? doAparelho();
    aplicar(pedido);
  };
  noite.addEventListener("change", conferir);
  addEventListener("storage", conferir);
  return () => {
    noite.removeEventListener("change", conferir);
    removeEventListener("storage", conferir);
  };
}

let ultima: ViewTransition | undefined;

/** O tema novo se espalha a partir do botão, como café derramado. */
export function trocarTema(botao: HTMLElement) {
  const novo: Tema = pedido === "escuro" ? "claro" : "escuro";
  pedido = novo;
  guardar(novo);
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    aplicar(novo);
    return;
  }

  const { left, top, width, height } = botao.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const alcance = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  raiz.style.setProperty("--gota", `${x}px ${y}px`);
  raiz.style.setProperty("--alcance", `${alcance}px`);
  raiz.dataset.trocando = "";

  const troca = document.startViewTransition(() => aplicar(novo));
  ultima = troca;
  troca.ready.catch(() => {}); // outra troca começou antes de esta aparecer
  troca.finished.finally(() => {
    if (ultima === troca) delete raiz.dataset.trocando;
  });
}
