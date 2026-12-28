import type { Plugin } from "vite";
import { naoEncontrada, paginas, SITE, type Pagina, type Rota } from "../src/data/paginas.ts";

const MARCA = "<!-- cabeca -->";
/** Trecho do index.html que só serve à página inicial. */
const SO_INICIO = /\s*<!-- so-inicio -->[\s\S]*?<!-- \/so-inicio -->/;

const texto = (valor: string) =>
  valor.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

const pessoa = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kauã Fernandes",
  url: `${SITE}/`,
  jobTitle: "Desenvolvedor full stack",
  sameAs: ["https://github.com/euKauatf", "https://www.linkedin.com/in/eukauatf"],
};

function cabeca(rota: Rota) {
  const { titulo, descricao, previa, previaAlt }: Pagina = paginas[rota];
  const linhas = [
    `<title>${texto(titulo)}</title>`,
    `<meta name="description" content="${texto(descricao)}" />`,
    `<link rel="canonical" href="${SITE}${rota}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="Kauã Fernandes" />`,
    `<meta property="og:title" content="${texto(titulo)}" />`,
    `<meta property="og:description" content="${texto(descricao)}" />`,
    `<meta property="og:url" content="${SITE}${rota}" />`,
    `<meta property="og:image" content="${SITE}/previa/${previa}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${texto(previaAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (rota === "/") {
    linhas.push(`<script type="application/ld+json">${JSON.stringify(pessoa)}</script>`);
  }
  return linhas.join("\n    ");
}

const cabeca404 = [
  `<title>${naoEncontrada.titulo}</title>`,
  `<meta name="description" content="${naoEncontrada.descricao}" />`,
  `<meta name="robots" content="noindex" />`,
].join("\n    ");

/** Endereço curto que leva a um arquivo. O GitHub Pages não tem redirecionamento próprio. */
const atalho = (destino: string) =>
  `<!doctype html><html lang="pt-BR"><meta charset="utf-8" /><title>Currículo de Kauã Fernandes</title><meta name="robots" content="noindex" /><meta http-equiv="refresh" content="0; url=${destino}" /><a href="${destino}">Abrir o currículo</a></html>\n`;

/**
 * WhatsApp, LinkedIn e outros não rodam JavaScript. Por isso, cada endereço ganha um HTML
 * com o próprio título e a própria prévia. Também gera a 404 e o mapa do site.
 */
export function gerarPaginas(): Plugin {
  return {
    name: "gerar-paginas",
    transformIndexHtml: (html) => html.replace(MARCA, () => cabeca("/")),
    generateBundle: {
      order: "post",
      handler(_, arquivos) {
        const index = arquivos["index.html"];
        if (index?.type !== "asset") return this.error("index.html não encontrado");

        const html = String(index.source);
        if (!html.includes(cabeca("/")) || !SO_INICIO.test(html)) {
          return this.error("As marcações do index.html mudaram");
        }

        const emitir = (fileName: string, source: string) =>
          this.emitFile({ type: "asset", fileName, source });
        const pagina = (novaCabeca: string) =>
          html.replace(SO_INICIO, "").replace(cabeca("/"), () => novaCabeca);

        const rotas = Object.keys(paginas) as Rota[];
        for (const rota of rotas) {
          if (rota !== "/") emitir(`${rota.slice(1)}.html`, pagina(cabeca(rota)));
        }
        emitir("404.html", pagina(cabeca404));
        emitir("curriculo.html", atalho("/Curriculo-Kaua.pdf"));
        emitir(
          "sitemap.xml",
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rotas
            .map((rota) => `  <url><loc>${SITE}${rota}</loc></url>`)
            .join("\n")}\n</urlset>\n`,
        );
      },
    },
  };
}
