// Converte as fotos de fotos-originais/ em AVIF e WebP, em várias larguras
// (PERF-01), e grava content/fotos.gerado.json com largura e altura reais
// de cada uma (evita salto de layout).
// Uso: coloque as fotos (JPG, PNG ou WebP) em fotos-originais/ e rode `npm run fotos`.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const ORIGEM = path.resolve("fotos-originais");
const DESTINO = path.resolve("public/fotos");
const MANIFESTO = path.resolve("content/fotos.gerado.json");
const LARGURAS = [480, 800, 1200, 1800];
const ACEITOS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

await rm(DESTINO, { recursive: true, force: true });
await mkdir(DESTINO, { recursive: true });

const manifesto = {};
const arquivos = (await readdir(ORIGEM)).filter((a) => ACEITOS.has(path.extname(a).toLowerCase())).sort();

for (const arquivo of arquivos) {
  const nome = path.basename(arquivo, path.extname(arquivo))
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  // rotate() aplica a orientação EXIF; os metadados (GPS, câmera) são descartados.
  const bruto = await readFile(path.join(ORIGEM, arquivo));
  // Hash do conteúdo no nome: o navegador pode guardar a foto por 1 ano (PERF-21)
  // e, se a foto mudar, o nome muda junto.
  const hash = createHash("sha256").update(bruto).digest("hex").slice(0, 8);
  const imagem = sharp(bruto).rotate();
  const { width, height } = await imagem.metadata().then(async (m) => {
    const girada = m.orientation && m.orientation >= 5;
    return girada ? { width: m.height, height: m.width } : { width: m.width, height: m.height };
  });
  const larguras = LARGURAS.filter((l) => l <= width);
  // Inclui a largura original quando ela fica entre dois tamanhos (ex.: foto de 1080px).
  if (larguras.length === 0 || (larguras.at(-1) < width && width < LARGURAS.at(-1))) larguras.push(width);
  for (const l of larguras) {
    const redimensionada = imagem.clone().resize({ width: l });
    await redimensionada.clone().avif({ quality: 50, effort: 4 }).toFile(path.join(DESTINO, `${nome}-${l}-${hash}.avif`));
    await redimensionada.clone().webp({ quality: 72 }).toFile(path.join(DESTINO, `${nome}-${l}-${hash}.webp`));
  }
  manifesto[nome] = { largura: width, altura: height, larguras, hash };
  console.log(`${arquivo} -> ${nome} (${larguras.join(", ")})`);
}

await writeFile(MANIFESTO, JSON.stringify(manifesto, null, 2) + "\n");
console.log(`\n${arquivos.length} fotos processadas. Manifesto: content/fotos.gerado.json`);
