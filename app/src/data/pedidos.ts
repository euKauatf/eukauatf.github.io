import type { Texto } from "./paginas";

export interface Pedido {
  /** O português também é o valor enviado, para chegar igual no e-mail nas duas línguas. */
  nome: Texto;
  /** O que ajuda a responder melhor, mostrado junto da mensagem. */
  dica?: Texto;
}

export const pedidos: Pedido[] = [
  {
    nome: ["Vaga de estágio ou júnior", "Internship or junior job"],
    dica: [
      "Ajuda saber a empresa, se é presencial ou remoto e o link da vaga.",
      "It helps to know the company, whether it's on-site or remote, and the job link.",
    ],
  },
  {
    nome: ["Site de empresa", "Company website"],
    dica: [
      "Ajuda saber o que a empresa faz e se já existe um site.",
      "It helps to know what the company does and whether it already has a website.",
    ],
  },
  {
    nome: ["Página de divulgação", "Landing page"],
    dica: [
      "Ajuda saber o que você quer divulgar e para quem.",
      "It helps to know what you want to promote and to whom.",
    ],
  },
  {
    nome: ["Sistema sob medida", "Custom system"],
    dica: [
      "Ajuda saber qual tarefa dá trabalho hoje e quem vai usar o sistema.",
      "It helps to know which task takes effort today and who will use the system.",
    ],
  },
  { nome: ["Outro assunto", "Something else"] },
];

export const prazos: Texto[] = [
  ["O quanto antes", "As soon as possible"],
  ["Nos próximos meses", "In the next few months"],
  ["Ainda sem data", "No date yet"],
];

/** A opção marcada, nas duas línguas, a partir do valor em português. */
export const opcaoMarcada = (valor: string): Texto =>
  [...pedidos.map(({ nome }) => nome), ...prazos].find(([pt]) => pt === valor) ?? [valor, valor];
