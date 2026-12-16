// Carrega .env.local / .env.production / .env (na ordem do Next.js) para os scripts.
import { existsSync } from "node:fs";

export function carregarEnv() {
  const arquivos = [".env.production.local", ".env.local", ".env.production", ".env"];
  for (const a of arquivos) {
    if (existsSync(a)) process.loadEnvFile(a);
  }
}
