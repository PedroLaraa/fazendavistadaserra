import { normalizarTelefoneBR } from "./telefone";

/**
 * Monta o link do WhatsApp com a mensagem pronta.
 * Sem número válido, o link abre o WhatsApp para o visitante escolher o
 * contato, em vez de mandar a mensagem a um número errado.
 */
export function linkWhatsapp(numero: string | null, mensagem: string): string {
  const texto = encodeURIComponent(mensagem.trim());
  const normalizado = numero ? normalizarTelefoneBR(numero) : null;
  return normalizado
    ? `https://wa.me/${normalizado}?text=${texto}`
    : `https://wa.me/?text=${texto}`;
}
