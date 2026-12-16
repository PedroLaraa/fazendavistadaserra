// Impede publicar em produção com conteúdo de exemplo ou dado faltando (DES-24).
// Rodado por `npm run build:producao`.
import { carregarEnv } from "./carregar-env.mjs";

carregarEnv();
const { site } = await import("../content/site.ts");
const { legal } = await import("../content/legal.ts");

const pendencias = [];
function varrer(valor, caminho) {
  if (valor && typeof valor === "object") {
    if (valor.exemplo === true) pendencias.push(`${caminho} ainda é conteúdo de exemplo`);
    for (const [k, v] of Object.entries(valor)) varrer(v, `${caminho}.${k}`);
  }
}
varrer(site, "site");
if (!site.whatsapp) pendencias.push("site.whatsapp está vazio (número da fazenda)");
if (!legal.fotosAutorizadasPorEscrito) pendencias.push("legal.fotosAutorizadasPorEscrito é false (autorização escrita da fazenda para usar as fotos)");
if (!legal.revisadoPorAdvogado) pendencias.push("legal.revisadoPorAdvogado é false (revisão jurídica dos textos)");
const url = process.env.NEXT_PUBLIC_SITE_URL ?? "";
if (!url.startsWith("https://")) pendencias.push("NEXT_PUBLIC_SITE_URL precisa usar https:// em produção");

if (pendencias.length) {
  console.error(`\nAinda não dá para publicar em produção. ${pendencias.length} pendência(s):\n- ${pendencias.join("\n- ")}\n`);
  process.exit(1);
}
console.log("Conteúdo pronto para produção.");
