/** Título, descrição e imagem de prévia de cada endereço do site. */
export const SITE = "https://eukauatf.github.io";

export interface Pagina {
  titulo: string;
  descricao: string;
  /** Imagem de 1200 x 630 em public/previa, mostrada quando alguém compartilha o link. */
  previa: string;
  previaAlt: string;
}

const inicio = {
  previa: "inicio.jpg",
  previaAlt:
    "Kauã Fernandes, desenvolvedor full stack, ao lado da tela do site da Otaviano Transportes",
};

export const paginas = {
  "/": {
    titulo: "Kauã Fernandes, desenvolvedor full stack",
    descricao:
      "Kauã Fernandes é desenvolvedor full stack com React, TypeScript e C#/.NET. Veja projetos feitos para problemas reais.",
    ...inicio,
  },
  "/contato": {
    titulo: "Contato de Kauã Fernandes",
    descricao:
      "Fale com Kauã Fernandes sobre vagas de estágio ou júnior e projetos freelance: e-mail, telefone, LinkedIn e formulário.",
    ...inicio,
  },
  "/como-fiz": {
    titulo: "Como fiz este site, por Kauã Fernandes",
    descricao:
      "Os bastidores do portfólio de Kauã Fernandes: a simulação do café, a velocidade e a acessibilidade, com demonstrações para mexer.",
    ...inicio,
  },
  "/projetos/otaviano-transportes": {
    titulo: "Otaviano Transportes, projeto de Kauã Fernandes",
    descricao:
      "Site de uma transportadora, com formulários de cotação e de rastreio. Front-end em React e TypeScript.",
    previa: "otaviano-transportes.jpg",
    previaAlt: "Formulário de cotação de frete da Otaviano Transportes",
  },
  "/projetos/sigme": {
    titulo: "SIGME, projeto de Kauã Fernandes",
    descricao:
      "Sistema de inscrições, sorteio de vagas e presença para o evento acadêmico do IFRJ Pinheiral. Front-end em React e TypeScript.",
    previa: "sigme.jpg",
    previaAlt: "Programação do evento no SIGME",
  },
  "/projetos/conexa": {
    titulo: "Conexa, projeto de Kauã Fernandes",
    descricao:
      "Pesquisas com ex-alunos, para uma universidade entender por que eles saem. Front-end em React e TypeScript.",
    previa: "conexa.jpg",
    previaAlt: "Desenho de um envelope e de uma folha de resultados",
  },
  "/projetos/estudos-csharp": {
    titulo: "Estudos C#, projeto de Kauã Fernandes",
    descricao:
      "API em C# e ASP.NET Core com login e progresso, para um site de estudos em React. Projeto individual.",
    previa: "estudos-csharp.jpg",
    previaAlt: "Página inicial do site de estudos de C#",
  },
  "/projetos/estugram": {
    titulo: "Estugram, projeto de Kauã Fernandes",
    descricao:
      "Curso de TypeScript e React em que o código roda e é corrigido no próprio navegador. Projeto individual, em andamento.",
    previa: "estugram.jpg",
    previaAlt: "Página inicial do curso no Estugram",
  },
  "/projetos/kauaffe": {
    titulo: "Kauaffè, projeto de Kauã Fernandes",
    descricao:
      "Autoatendimento para cafeteria, com cardápio ao vivo, comanda, acompanhamento do pedido e painel da cozinha. Projeto individual em React, TypeScript e Firebase.",
    previa: "kauaffe.jpg",
    previaAlt: "Cardápio do Kauaffè",
  },
} satisfies Record<string, Pagina>;

export type Rota = keyof typeof paginas;

export const naoEncontrada = {
  titulo: "Página não encontrada, Kauã Fernandes",
  descricao: "Esta página não existe.",
};
