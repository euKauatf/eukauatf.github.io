// As mesmas regras do formulário da Otaviano Transportes.

export const mascararCep = (valor: string) =>
  valor
    .replace(/\D/g, "")
    .replace(/^(\d{5})(\d)/, "$1-$2")
    .slice(0, 9);

export const mascararValor = (valor: string) =>
  valor
    .replace(/\D/g, "")
    .slice(0, 11)
    .replace(/(\d)(\d{2})$/, "$1,$2")
    .replace(/(?=(\d{3})+(\D))\B/g, ".");

export const mascararPeso = (valor: string) =>
  valor.replace(/[^0-9.,]/g, "").slice(0, 9);
