// Valida as variáveis de ambiente antes do build (SEG-15).
import { carregarEnv } from "./carregar-env.mjs";

carregarEnv();
const erros = [];
const url = process.env.NEXT_PUBLIC_SITE_URL;
if (!url) {
  erros.push("NEXT_PUBLIC_SITE_URL não está definida. Copie .env.example para .env.local.");
} else {
  try {
    const u = new URL(url);
    if (!["http:", "https:"].includes(u.protocol)) erros.push("NEXT_PUBLIC_SITE_URL precisa começar com http:// ou https://");
    if (url.endsWith("/")) erros.push("NEXT_PUBLIC_SITE_URL não pode terminar com barra.");
  } catch {
    erros.push(`NEXT_PUBLIC_SITE_URL inválida: "${url}"`);
  }
}
if (erros.length) {
  console.error("\nErro nas variáveis de ambiente:\n- " + erros.join("\n- ") + "\n");
  process.exit(1);
}
console.log(`Variáveis de ambiente ok (NEXT_PUBLIC_SITE_URL=${url}).`);
