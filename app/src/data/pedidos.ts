export interface Pedido {
  nome: string;
  /** O que ajuda a responder melhor, mostrado junto da mensagem. */
  dica: string;
}

export const pedidos: Pedido[] = [
  {
    nome: "Vaga de estágio ou júnior",
    dica: "Ajuda saber a empresa, se é presencial ou remoto e o link da vaga.",
  },
  {
    nome: "Site de empresa",
    dica: "Ajuda saber o que a empresa faz e se já existe um site.",
  },
  {
    nome: "Página de divulgação",
    dica: "Ajuda saber o que você quer divulgar e para quem.",
  },
  {
    nome: "Sistema sob medida",
    dica: "Ajuda saber qual tarefa dá trabalho hoje e quem vai usar o sistema.",
  },
  { nome: "Outro assunto", dica: "" },
];

export const prazos = ["O quanto antes", "Nos próximos meses", "Ainda sem data"];
