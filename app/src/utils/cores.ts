/** Cor do tema em uso, para o que é desenhado em canvas. */
export const cor = (nome: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--color-${nome}`).trim();
