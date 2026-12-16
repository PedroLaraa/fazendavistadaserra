// Gera os arquivos de cabeçalhos de cada hospedagem a partir de config/cabecalhos.mjs.
import { writeFile } from "node:fs/promises";
import { CACHE_HTML, CACHE_IMUTAVEL, CAMINHOS_IMUTAVEIS, SEGURANCA } from "../config/cabecalhos.mjs";

const aviso = "Gerado por scripts/gerar-headers.mjs a partir de config/cabecalhos.mjs. Não edite à mão.";
const lista = (obj) => Object.entries(obj).map(([key, value]) => ({ key, value }));

// Vercel
const vercel = {
  $comentario: aviso,
  trailingSlash: true,
  headers: [
    { source: "/(.*)", headers: lista({ ...SEGURANCA, "Cache-Control": CACHE_HTML }) },
    ...CAMINHOS_IMUTAVEIS.map((c) => ({ source: `${c}(.*)`, headers: lista({ "Cache-Control": CACHE_IMUTAVEL }) })),
  ],
};
await writeFile("vercel.json", JSON.stringify(vercel, null, 2) + "\n");

// Netlify / Cloudflare Pages
const linhas = (obj) => Object.entries(obj).map(([k, v]) => `  ${k}: ${v}`).join("\n");
const headers = [
  `# ${aviso}`,
  "/*",
  linhas(SEGURANCA),
  // HTML: as duas plataformas já revalidam a cada visita por padrão.
  ...CAMINHOS_IMUTAVEIS.map((c) => `${c}*\n  Cache-Control: ${CACHE_IMUTAVEL}`),
  "",
].join("\n");
await writeFile("public/_headers", headers);

// Apache
const htaccess = `# ${aviso}
Options -Indexes
ErrorDocument 404 /404.html
DirectoryIndex index.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  # Força HTTPS (SEG-19)
  RewriteCond %{HTTPS} !=on
  RewriteCond %{HTTP:X-Forwarded-Proto} !https
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  # Bloqueia arquivos ocultos (.env, .git...) exceto .well-known (SEG-25)
  RewriteRule (^|/)\\.(?!well-known/) - [F,L]
</IfModule>

<IfModule mod_headers.c>
${Object.entries(SEGURANCA).map(([k, v]) => `  Header always set ${k} "${v}"`).join("\n")}
  Header set Cache-Control "${CACHE_HTML}"
  <If "%{REQUEST_URI} =~ m#^(${CAMINHOS_IMUTAVEIS.map((c) => c.replace(/\//g, "\\/")).join("|")})#">
    Header set Cache-Control "${CACHE_IMUTAVEL}"
  </If>
</IfModule>

# Compressão (PERF-20)
<IfModule mod_brotli.c>
  AddOutputFilterByType BROTLI_COMPRESS text/html text/css application/javascript application/json image/svg+xml text/xml text/plain
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml text/xml text/plain
</IfModule>
`;
await writeFile("public/.htaccess", htaccess);
console.log("Cabeçalhos gerados: vercel.json, public/_headers, public/.htaccess");
