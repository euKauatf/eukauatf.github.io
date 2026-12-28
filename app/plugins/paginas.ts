import type { Plugin } from "vite";
import { naoEncontrada, paginas, SITE, type Pagina, type Rota } from "../src/data/paginas.ts";

const MARCA = "<!-- cabeca -->";
/** Trecho do index.html que só serve à página inicial. */
const SO_INICIO = /\s*<!-- so-inicio -->[\s\S]*?<!-- \/so-inicio -->/;

const texto = (valor: string) =>
  valor.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

const pessoa = (ingles: boolean) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kauã Fernandes",
  url: `${SITE}/`,
  jobTitle: ingles ? "Full stack developer" : "Desenvolvedor full stack",
  sameAs: ["https://github.com/euKauatf", "https://www.linkedin.com/in/eukauatf"],
});

function cabeca(rota: Rota, ingles = false) {
  const pagina: Pagina = paginas[rota];
  const [titulo, descricao, previaAlt] = [pagina.titulo, pagina.descricao, pagina.previaAlt].map(
    ([pt, en]) => (ingles ? en : pt),
  );
  const endereco = SITE + (ingles ? pagina.en : rota);
  const previa = `${SITE}/previa/${ingles ? "en/" : ""}${pagina.previa}`;
  const linhas = [
    `<title>${texto(titulo)}</title>`,
    `<meta name="description" content="${texto(descricao)}" />`,
    `<link rel="canonical" href="${endereco}" />`,
    `<link rel="alternate" hreflang="pt-BR" href="${SITE}${rota}" />`,
    `<link rel="alternate" hreflang="en" href="${SITE}${pagina.en}" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}${rota}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${ingles ? "en_US" : "pt_BR"}" />`,
    `<meta property="og:site_name" content="Kauã Fernandes" />`,
    `<meta property="og:title" content="${texto(titulo)}" />`,
    `<meta property="og:description" content="${texto(descricao)}" />`,
    `<meta property="og:url" content="${endereco}" />`,
    `<meta property="og:image" content="${previa}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${texto(previaAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (rota === "/") {
    linhas.push(`<script type="application/ld+json">${JSON.stringify(pessoa(ingles))}</script>`);
  }
  return linhas.join("\n    ");
}

const cabeca404 = [
  `<title>${naoEncontrada.titulo[0]}</title>`,
  `<meta name="description" content="${naoEncontrada.descricao[0]}" />`,
  `<meta name="robots" content="noindex" />`,
].join("\n    ");

/** Endereço curto que leva a um arquivo. O GitHub Pages não tem redirecionamento próprio. */
const atalho = (destino: string) =>
  `<!doctype html><html lang="pt-BR"><meta charset="utf-8" /><title>Currículo de Kauã Fernandes</title><meta name="robots" content="noindex" /><meta http-equiv="refresh" content="0; url=${destino}" /><a href="${destino}">Abrir o currículo</a></html>\n`;

/**
 * WhatsApp, LinkedIn e outros não rodam JavaScript. Por isso, cada endereço ganha um HTML
 * com o próprio título e a própria prévia, em português e em inglês. Também gera a 404 e o mapa
 * do site.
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
        const semInicio = html.replace(SO_INICIO, "");
        const trocar = (base: string, novaCabeca: string) =>
          base.replace(cabeca("/"), () => novaCabeca);

        const rotas = Object.keys(paginas) as Rota[];
        for (const rota of rotas) {
          const base = rota === "/" ? html : semInicio;
          const emIngles = trocar(base, cabeca(rota, true)).replace('lang="pt-BR"', 'lang="en-US"');
          emitir(`${paginas[rota].en.slice(1)}.html`, emIngles);
          // Também existe a pasta en/, então o endereço com barra no fim precisa de um arquivo
          if (rota === "/") emitir("en/index.html", emIngles);
          else emitir(`${rota.slice(1)}.html`, trocar(base, cabeca(rota)));
        }
        emitir("404.html", trocar(semInicio, cabeca404));
        emitir("curriculo.html", atalho("/Curriculo-Kaua.pdf"));
        emitir(
          "sitemap.xml",
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rotas
            .flatMap((rota) => [rota, paginas[rota].en])
            .map((endereco) => `  <url><loc>${SITE}${endereco}</loc></url>`)
            .join("\n")}\n</urlset>\n`,
        );
      },
    },
  };
}
