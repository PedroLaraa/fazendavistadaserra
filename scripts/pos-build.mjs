// Depois do build: confere a saída e gera sitemap.xml e robots.txt.
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { carregarEnv } from "./carregar-env.mjs";

carregarEnv();
const OUT = path.resolve("out");
const URL_SITE = process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");

async function listar(dir) {
  const itens = await readdir(dir, { withFileTypes: true });
  const arquivos = await Promise.all(
    itens.map((i) => (i.isDirectory() ? listar(path.join(dir, i.name)) : [path.join(dir, i.name)])),
  );
  return arquivos.flat();
}

const arquivos = await listar(OUT);
const erros = [];

// 1. Nenhum source map publicado (SEG-25).
for (const a of arquivos.filter((a) => a.endsWith(".map"))) await rm(a);

// 2. Nenhum script ou estilo embutido: é o que permite a CSP sem 'unsafe-inline' (SEG-11, SEG-21).
for (const a of arquivos.filter((a) => a.endsWith(".html"))) {
  const html = await readFile(a, "utf8");
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const [, attrs, corpo] = m;
    const naoExecutavel = /type="application\/(ld\+)?json"/.test(attrs);
    if (!/\bsrc=/.test(attrs) && !naoExecutavel && corpo.trim()) {
      erros.push(`${path.relative(OUT, a)}: script embutido (${corpo.trim().slice(0, 60)}...)`);
    }
  }
  if (/<style[\s>]/.test(html)) erros.push(`${path.relative(OUT, a)}: tag <style> embutida`);
  if (/\sstyle="/.test(html)) erros.push(`${path.relative(OUT, a)}: atributo style embutido`);
}

// 3. sitemap.xml e robots.txt (EXT-05).
const hoje = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
const paginas = ["/", "/privacidade/"];
await writeFile(
  path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas.map((p) => `  <url><loc>${URL_SITE}${p}</loc><lastmod>${hoje}</lastmod></url>`).join("\n")}
</urlset>
`,
);
await writeFile(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${URL_SITE}/sitemap.xml\n`);

if (erros.length) {
  console.error("\nA saída do build quebra a Content-Security-Policy:\n- " + erros.join("\n- "));
  process.exit(1);
}
console.log("Pós-build ok: sem scripts ou estilos embutidos, sem source maps, sitemap.xml e robots.txt gerados.");
