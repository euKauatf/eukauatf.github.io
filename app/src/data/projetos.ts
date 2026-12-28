import cotacao from "@/assets/images/projetos/otaviano-cotacao.webp";
import sigme from "@/assets/images/projetos/sigme.webp";
import estudos from "@/assets/images/projetos/estudos-csharp.webp";
import estugram from "@/assets/images/projetos/estugram-exercicio.webp";
import kauaffe from "@/assets/images/projetos/kauaffe-cardapio.webp";
import conexa from "@/assets/images/projetos/conexa.webp";
import type { NomeCena } from "./cenas";

export interface Projeto {
  nome: string;
  resumo: string;
  papel: string;
  tecnologias: string;
  imagem: { src: string; alt: string; largura: number; altura: number; cena?: NomeCena };
  link: { texto: string; para: string };
}

export const destaques: Projeto[] = [
  {
    nome: "Otaviano Transportes",
    resumo:
      "Site de uma transportadora. Os formulários de cotação e de rastreio montam um e-mail organizado para a equipe.",
    papel: "Fiz o front-end e o visual dos e-mails. A API é do meu colega.",
    tecnologias: "React, TypeScript, Laravel",
    imagem: {
      src: cotacao,
      alt: "Formulário de cotação de frete da Otaviano Transportes, preenchido com dados de exemplo",
      largura: 1100,
      altura: 688,
      cena: "otaviano",
    },
    link: { texto: "Ver o projeto", para: "/projetos/otaviano-transportes" },
  },
  {
    nome: "SIGME",
    resumo:
      "Inscrições, sorteio de vagas e presença por QR Code no evento acadêmico do IFRJ. Antes, a comissão sorteava as vagas à mão.",
    papel: "Fiz o front-end. Projeto final do curso técnico, com seis pessoas na equipe e três no código.",
    tecnologias: "React, TypeScript, Laravel, PostgreSQL",
    imagem: {
      src: sigme,
      alt: "Programação do evento no SIGME, com um botão para participar de cada atividade",
      largura: 1100,
      altura: 625,
      cena: "sigme",
    },
    link: { texto: "Ver o projeto", para: "/projetos/sigme" },
  },
];

export const outros: Projeto[] = [
  {
    nome: "Estudos C#",
    resumo:
      "Site de estudos com uma API que cuida do login e guarda o progresso de cada pessoa.",
    papel: "Projeto individual, da API ao site.",
    tecnologias: "C#, ASP.NET Core, EF Core, React",
    imagem: {
      src: estudos,
      alt: "Página inicial do site de estudos, com os 14 dias do plano e a próxima lição",
      largura: 1100,
      altura: 688,
    },
    link: { texto: "Ver o projeto", para: "/projetos/estudos-csharp" },
  },
  {
    nome: "Conexa",
    resumo:
      "Pesquisas com ex-alunos, para a universidade entender por que eles saem. Em andamento.",
    papel: "Fiz o front-end. A API em .NET é dos meus colegas.",
    tecnologias: "React, TypeScript, .NET 8",
    imagem: {
      src: conexa,
      alt: "Resultados de uma pesquisa no Conexa, com um gráfico para cada pergunta",
      largura: 1100,
      altura: 688,
    },
    link: { texto: "Ver o projeto", para: "/projetos/conexa" },
  },
  {
    nome: "Estugram",
    resumo:
      "Curso de TypeScript e React que roda e testa o código no navegador. Em andamento, com 4 dos 30 tópicos prontos.",
    papel: "Projeto individual.",
    tecnologias: "React, TypeScript, Web Workers",
    imagem: {
      src: estugram,
      alt: "Exercício do Estugram corrigido, com os quatro testes passando",
      largura: 900,
      altura: 563,
      cena: "estugram",
    },
    link: { texto: "Ver o projeto", para: "/projetos/estugram" },
  },
  {
    nome: "Kauaffè",
    resumo:
      "Autoatendimento para cafeteria: o cliente pede da mesa e acompanha o preparo, e a cozinha recebe a comanda na hora.",
    papel: "Projeto individual.",
    tecnologias: "React, TypeScript, Firebase",
    imagem: {
      src: kauaffe,
      alt: "Cardápio do Kauaffè, com um café esgotado e a comanda ao lado",
      largura: 1100,
      altura: 688,
      cena: "kauaffe",
    },
    link: { texto: "Ver o projeto", para: "/projetos/kauaffe" },
  },
];
