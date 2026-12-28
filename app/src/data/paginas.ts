/** Endereço, título, descrição e imagem de prévia de cada página, em português e em inglês. */
export const SITE = "https://eukauatf.github.io";

/** O mesmo texto nas duas línguas: [português, inglês]. */
export type Texto = [pt: string, en: string];

export interface Pagina {
  /** Endereço da versão em inglês. O português é a própria chave. */
  en: string;
  titulo: Texto;
  descricao: Texto;
  /** Imagem de 1200 x 630 em public/previa e public/previa/en, mostrada ao compartilhar o link. */
  previa: string;
  previaAlt: Texto;
}

const inicio = {
  previa: "inicio.jpg",
  previaAlt: [
    "Kauã Fernandes, desenvolvedor full stack, ao lado da tela do site da Otaviano Transportes",
    "Kauã Fernandes, full stack developer, next to a screenshot of the Otaviano Transportes website",
  ] satisfies Texto,
};

export const paginas = {
  "/": {
    en: "/en",
    titulo: [
      "Kauã Fernandes, desenvolvedor full stack",
      "Kauã Fernandes, full stack developer",
    ],
    descricao: [
      "Kauã Fernandes é desenvolvedor full stack com React, TypeScript e C#/.NET. Veja projetos feitos para problemas reais.",
      "Kauã Fernandes is a full stack developer working with React, TypeScript and C#/.NET. See projects built for real problems.",
    ],
    ...inicio,
  },
  "/contato": {
    en: "/en/contact",
    titulo: ["Contato de Kauã Fernandes", "Contact Kauã Fernandes"],
    descricao: [
      "Fale com Kauã Fernandes sobre vagas de estágio ou júnior e projetos freelance: e-mail, telefone, LinkedIn e formulário.",
      "Talk to Kauã Fernandes about internships, junior positions and freelance projects: email, phone, LinkedIn and a contact form.",
    ],
    ...inicio,
  },
  "/como-fiz": {
    en: "/en/how-i-built-this",
    titulo: ["Como fiz este site, por Kauã Fernandes", "How I built this site, by Kauã Fernandes"],
    descricao: [
      "Os bastidores do portfólio de Kauã Fernandes: a simulação do café, a velocidade e a acessibilidade, com demonstrações para mexer.",
      "Behind the scenes of Kauã Fernandes' portfolio: the coffee simulation, speed and accessibility, with demos you can play with.",
    ],
    ...inicio,
  },
  "/projetos/otaviano-transportes": {
    en: "/en/projects/otaviano-transportes",
    titulo: [
      "Otaviano Transportes, projeto de Kauã Fernandes",
      "Otaviano Transportes, a project by Kauã Fernandes",
    ],
    descricao: [
      "Site de uma transportadora, com formulários de cotação e de rastreio. Front-end em React e TypeScript.",
      "Website for a freight company, with quote and tracking forms. Front end in React and TypeScript.",
    ],
    previa: "otaviano-transportes.jpg",
    previaAlt: [
      "Formulário de cotação de frete da Otaviano Transportes",
      "Otaviano Transportes freight quote form",
    ],
  },
  "/projetos/sigme": {
    en: "/en/projects/sigme",
    titulo: ["SIGME, projeto de Kauã Fernandes", "SIGME, a project by Kauã Fernandes"],
    descricao: [
      "Sistema de inscrições, sorteio de vagas e presença para o evento acadêmico do IFRJ Pinheiral. Front-end em React e TypeScript.",
      "Sign-ups, a draw for spots and attendance for the academic event at IFRJ Pinheiral, in Brazil. Front end in React and TypeScript.",
    ],
    previa: "sigme.jpg",
    previaAlt: ["Programação do evento no SIGME", "Event schedule in SIGME"],
  },
  "/projetos/conexa": {
    en: "/en/projects/conexa",
    titulo: ["Conexa, projeto de Kauã Fernandes", "Conexa, a project by Kauã Fernandes"],
    descricao: [
      "Pesquisas com ex-alunos, para uma universidade entender por que eles saem. Front-end em React e TypeScript.",
      "Surveys with former students, so a university can understand why they leave. Front end in React and TypeScript.",
    ],
    previa: "conexa.jpg",
    previaAlt: ["Resultados de uma pesquisa no Conexa", "Survey results in Conexa"],
  },
  "/projetos/estudos-csharp": {
    en: "/en/projects/estudos-csharp",
    titulo: ["Estudos C#, projeto de Kauã Fernandes", "Estudos C#, a project by Kauã Fernandes"],
    descricao: [
      "API em C# e ASP.NET Core com login e progresso, para um site de estudos em React. Projeto individual.",
      "C# and ASP.NET Core API with login and progress tracking, for a study site in React. Solo project.",
    ],
    previa: "estudos-csharp.jpg",
    previaAlt: ["Página inicial do site de estudos de C#", "Home page of the C# study site"],
  },
  "/projetos/estugram": {
    en: "/en/projects/estugram",
    titulo: ["Estugram, projeto de Kauã Fernandes", "Estugram, a project by Kauã Fernandes"],
    descricao: [
      "Curso de TypeScript e React em que o código roda e é corrigido no próprio navegador. Projeto individual, em andamento.",
      "TypeScript and React course where the code runs and is checked right in the browser. Solo project, in progress.",
    ],
    previa: "estugram.jpg",
    previaAlt: ["Página inicial do curso no Estugram", "Course home page in Estugram"],
  },
  "/projetos/kauaffe": {
    en: "/en/projects/kauaffe",
    titulo: ["Kauaffè, projeto de Kauã Fernandes", "Kauaffè, a project by Kauã Fernandes"],
    descricao: [
      "Autoatendimento para cafeteria, com cardápio ao vivo, comanda, acompanhamento do pedido e painel da cozinha. Projeto individual em React, TypeScript e Firebase.",
      "Self-service ordering for a coffee shop, with a live menu, order tracking and a kitchen dashboard. Solo project in React, TypeScript and Firebase.",
    ],
    previa: "kauaffe.jpg",
    previaAlt: ["Cardápio do Kauaffè", "Kauaffè menu"],
  },
} satisfies Record<string, Pagina>;

export type Rota = keyof typeof paginas;

export const naoEncontrada: { titulo: Texto; descricao: Texto } = {
  titulo: ["Página não encontrada, Kauã Fernandes", "Page not found, Kauã Fernandes"],
  descricao: ["Esta página não existe.", "This page does not exist."],
};
