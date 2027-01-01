import cotacao from "@/assets/images/projetos/otaviano-cotacao.webp";
import sigme from "@/assets/images/projetos/sigme.webp";
import estudos from "@/assets/images/projetos/estudos-csharp.webp";
import estugram from "@/assets/images/projetos/estugram-exercicio.webp";
import kauaffe from "@/assets/images/projetos/kauaffe-cardapio.webp";
import conexa from "@/assets/images/projetos/conexa.webp";
import type { NomeCena } from "./cenas";
import type { Rota, Texto } from "./paginas";

export interface Projeto {
  nome: string;
  resumo: Texto;
  papel: Texto;
  tecnologias: string;
  imagem: { src: string; alt: Texto; largura: number; altura: number; cena?: NomeCena };
  rota: Rota;
}

export const destaques: Projeto[] = [
  {
    nome: "Otaviano Transportes",
    resumo: [
      "Site de uma transportadora. Os formulários de cotação e de rastreio montam um e-mail organizado para a equipe.",
      "Website for a freight company. The quote and tracking forms build a well-organized email for the team.",
    ],
    papel: [
      "Fiz o front-end e o visual dos e-mails. A API é do meu colega.",
      "I built the front end and designed the emails. The API is my teammate's work.",
    ],
    tecnologias: "React, TypeScript, Laravel",
    imagem: {
      src: cotacao,
      alt: [
        "Formulário de cotação de frete da Otaviano Transportes, preenchido com dados de exemplo",
        "Otaviano Transportes freight quote form, filled in with sample data",
      ],
      largura: 1100,
      altura: 688,
      cena: "otaviano",
    },
    rota: "/projetos/otaviano-transportes",
  },
  {
    nome: "SIGME",
    resumo: [
      "Inscrições, sorteio de vagas e presença por QR Code no evento acadêmico do IFRJ, que já usou o sistema com cerca de 340 alunos. Antes, a comissão sorteava as vagas à mão.",
      "Sign-ups, a draw for spots and QR code attendance for the academic event at my school, IFRJ, which has used it with about 340 students. Before it, the committee drew the spots by hand.",
    ],
    papel: [
      "Fiz o front-end. Projeto final do curso técnico, com seis pessoas na equipe e três no código.",
      "I built the front end. Final project of my technical course, with a team of six and three people coding.",
    ],
    tecnologias: "React, TypeScript, Laravel, PostgreSQL",
    imagem: {
      src: sigme,
      alt: [
        "Programação do evento no SIGME, com um botão para participar de cada atividade",
        "Event schedule in SIGME, with a button to join each activity",
      ],
      largura: 1100,
      altura: 625,
      cena: "sigme",
    },
    rota: "/projetos/sigme",
  },
];

export const outros: Projeto[] = [
  {
    nome: "Estudos C#",
    resumo: [
      "Site de estudos com uma API que cuida do login e guarda o progresso de cada pessoa.",
      "Study site with an API that handles login and saves each person's progress.",
    ],
    papel: ["Projeto individual, da API ao site.", "Solo project, from the API to the website."],
    tecnologias: "C#, ASP.NET Core, EF Core, React",
    imagem: {
      src: estudos,
      alt: [
        "Página inicial do site de estudos, com os 14 dias do plano e a próxima lição",
        "Home page of the study site, with the 14 days of the plan and the next lesson",
      ],
      largura: 1100,
      altura: 688,
    },
    rota: "/projetos/estudos-csharp",
  },
  {
    nome: "Conexa",
    resumo: [
      "Pesquisas com ex-alunos, para a universidade entender por que eles saem. Em andamento.",
      "Surveys with former students, so the university can understand why they leave. In progress.",
    ],
    papel: [
      "Fiz o front-end. A API em .NET é dos meus colegas.",
      "I built the front end. The .NET API is my teammates' work.",
    ],
    tecnologias: "React, TypeScript, .NET 8",
    imagem: {
      src: conexa,
      alt: [
        "Resultados de uma pesquisa no Conexa, com um gráfico para cada pergunta",
        "Survey results in Conexa, with a chart for each question",
      ],
      largura: 1100,
      altura: 688,
    },
    rota: "/projetos/conexa",
  },
  {
    nome: "Estugram",
    resumo: [
      "Curso de TypeScript e React que roda e testa o código no navegador. Em andamento, com 4 dos 30 tópicos prontos.",
      "TypeScript and React course that runs and tests code in the browser. In progress, with 4 of 30 topics ready.",
    ],
    papel: ["Projeto individual.", "Solo project."],
    tecnologias: "React, TypeScript, Web Workers",
    imagem: {
      src: estugram,
      alt: [
        "Exercício do Estugram corrigido, com os quatro testes passando",
        "A fixed Estugram exercise, with all four tests passing",
      ],
      largura: 900,
      altura: 563,
      cena: "estugram",
    },
    rota: "/projetos/estugram",
  },
  {
    nome: "Kauaffè",
    resumo: [
      "Autoatendimento para cafeteria: o cliente pede da mesa e acompanha o preparo, e a cozinha recebe a comanda na hora.",
      "Self-service ordering for a coffee shop: customers order from the table and follow the preparation, and the kitchen gets the order right away.",
    ],
    papel: ["Projeto individual.", "Solo project."],
    tecnologias: "React, TypeScript, Firebase",
    imagem: {
      src: kauaffe,
      alt: [
        "Cardápio do Kauaffè, com um café esgotado e a comanda ao lado",
        "Kauaffè menu, with one coffee sold out and the order on the side",
      ],
      largura: 1100,
      altura: 688,
      cena: "kauaffe",
    },
    rota: "/projetos/kauaffe",
  },
];
