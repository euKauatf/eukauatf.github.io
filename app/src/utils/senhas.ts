/** A mesma conta de api/Seguranca/Senhas.cs, com o que o navegador já tem. */
const VOLTAS = 210_000;

const paraBase64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes));
const deBase64 = (texto: string) => Uint8Array.from(atob(texto), (letra) => letra.charCodeAt(0));

async function embaralhar(senha: string, sal: Uint8Array<ArrayBuffer>, voltas: number) {
  const chave = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(senha),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: sal, iterations: voltas },
    chave,
    256,
  );
  return paraBase64(new Uint8Array(bits));
}

/** Devolve "voltas.sal.resultado", o formato que a API guarda no banco. */
export async function gerarHash(senha: string) {
  const sal = crypto.getRandomValues(new Uint8Array(16));
  return `${VOLTAS}.${paraBase64(sal)}.${await embaralhar(senha, sal, VOLTAS)}`;
}

export async function conferirSenha(senha: string, salvo: string) {
  const [voltas, sal, resultado] = salvo.split(".");
  return (await embaralhar(senha, deBase64(sal), Number(voltas))) === resultado;
}
