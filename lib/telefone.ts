/**
 * Normaliza um telefone brasileiro digitado em qualquer formato
 * ("(31) 99999-9999", "+55 31 99999 9999", "031999999999"...) para
 * só dígitos com DDI 55 (UX-08). Retorna null se não for um número válido.
 */
export function normalizarTelefoneBR(entrada: string): string | null {
  let digitos = entrada.replace(/\D/g, "");
  if (digitos.startsWith("00")) digitos = digitos.slice(2); // 00 55 ...
  if (digitos.startsWith("0")) digitos = digitos.slice(1); // 0 + DDD (discagem nacional)
  if ((digitos.length === 12 || digitos.length === 13) && digitos.startsWith("55")) {
    digitos = digitos.slice(2);
  }
  if (digitos.length !== 10 && digitos.length !== 11) return null;
  const ddd = Number(digitos.slice(0, 2));
  if (ddd < 11 || ddd > 99 || digitos[0] === "0" || digitos[1] === "0") return null;
  if (digitos.length === 11 && digitos[2] !== "9") return null;
  return `55${digitos}`;
}

/** Exibe o telefone no padrão brasileiro, em grupos: (31) 99999-9999 (UX-02). */
export function formatarTelefoneBR(entrada: string): string | null {
  const normalizado = normalizarTelefoneBR(entrada);
  if (!normalizado) return null;
  const n = normalizado.slice(2);
  const ddd = n.slice(0, 2);
  const resto = n.slice(2);
  const corte = resto.length === 9 ? 5 : 4;
  return `(${ddd}) ${resto.slice(0, corte)}-${resto.slice(corte)}`;
}
