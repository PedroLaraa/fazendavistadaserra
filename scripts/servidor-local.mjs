// Servidor local da pasta out/, com os mesmos cabeçalhos da produção e
// compressão Brotli/GZIP. Serve para testar o build (npm start) e rodar os
// testes de ponta a ponta. Em produção, use a hospedagem (README.md).
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import zlib from "node:zlib";
import { CACHE_HTML, CACHE_IMUTAVEL, CAMINHOS_IMUTAVEIS, SEGURANCA } from "../config/cabecalhos.mjs";

const RAIZ = path.resolve("out");
const PORTA = Number(process.env.PORT ?? 3000);
const TIPOS = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "application/javascript; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon",
  ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml",
};
const COMPRIMIVEIS = new Set([".html", ".css", ".js", ".json", ".svg", ".txt", ".xml"]);
// Local roda em http; o HSTS e o upgrade só fazem sentido em https.
const cabecalhosLocais = { ...SEGURANCA };
delete cabecalhosLocais["Strict-Transport-Security"];
cabecalhosLocais["Content-Security-Policy"] = SEGURANCA["Content-Security-Policy"].replace("; upgrade-insecure-requests", "");

async function arquivoDe(caminho) {
  const alvo = path.normalize(path.join(RAIZ, caminho));
  if (!alvo.startsWith(RAIZ + path.sep) && alvo !== RAIZ) return null; // sem path traversal
  if (path.relative(RAIZ, alvo).split(path.sep).some((p) => p.startsWith("."))) return null; // sem arquivos ocultos
  for (const c of [alvo, path.join(alvo, "index.html")]) {
    const s = await stat(c).catch(() => null);
    if (s?.isFile()) return c;
  }
  return null;
}

createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD", ...cabecalhosLocais }).end();
    return;
  }
  let caminho;
  try {
    caminho = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400, cabecalhosLocais).end();
    return;
  }
  if (!caminho.endsWith("/") && !path.extname(caminho)) {
    res.writeHead(308, { Location: caminho + "/", ...cabecalhosLocais }).end();
    return;
  }
  let arquivo = await arquivoDe(caminho);
  let status = 200;
  if (!arquivo) {
    arquivo = path.join(RAIZ, "404.html");
    status = 404;
  }
  const ext = path.extname(arquivo);
  const cache = CAMINHOS_IMUTAVEIS.some((c) => caminho.startsWith(c)) ? CACHE_IMUTAVEL : CACHE_HTML;
  const cab = { ...cabecalhosLocais, "Content-Type": TIPOS[ext] ?? "application/octet-stream", "Cache-Control": cache, Vary: "Accept-Encoding" };
  const aceita = String(req.headers["accept-encoding"] ?? "");
  let fluxo = createReadStream(arquivo);
  if (COMPRIMIVEIS.has(ext) && /\bbr\b/.test(aceita)) {
    cab["Content-Encoding"] = "br";
    fluxo = fluxo.pipe(zlib.createBrotliCompress());
  } else if (COMPRIMIVEIS.has(ext) && /\bgzip\b/.test(aceita)) {
    cab["Content-Encoding"] = "gzip";
    fluxo = fluxo.pipe(zlib.createGzip());
  }
  res.writeHead(status, cab);
  if (req.method === "HEAD") return res.end();
  fluxo.pipe(res);
}).listen(PORTA, () => console.log(`Site em http://localhost:${PORTA}`));
