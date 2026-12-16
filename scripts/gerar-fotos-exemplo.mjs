// Gera imagens de EXEMPLO (ilustrações com o aviso "Foto de exemplo"),
// usadas só enquanto a fazenda não envia as fotos reais.
// Uso: node scripts/gerar-fotos-exemplo.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const destino = path.resolve("fotos-originais");
await mkdir(destino, { recursive: true });

const fotos = [
  ["exemplo-vista", "vista da serra", 2400, 1350],
  ["exemplo-salao", "salão de festas", 1600, 1200],
  ["exemplo-area-verde", "área verde", 1600, 1200],
  ["exemplo-casamento", "casamento", 1200, 1600],
  ["exemplo-varanda", "varanda", 1600, 1200],
  ["exemplo-mesa-posta", "mesa posta", 1600, 1200],
  ["exemplo-por-do-sol", "pôr do sol", 1600, 1200],
  ["exemplo-aniversario", "aniversário", 1200, 1600],
  ["exemplo-estacionamento", "entrada", 1600, 1200],
  ["exemplo-pista", "pista de dança", 1600, 1200],
];

// Gerador pseudoaleatório com semente, para o resultado ser sempre igual.
function aleatorio(semente) {
  let s = semente;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

function serra(largura, altura, base, amplitude, rnd) {
  const pontos = [];
  const passos = 9;
  for (let i = 0; i <= passos; i++) {
    const x = (largura / passos) * i;
    const y = base - rnd() * amplitude;
    pontos.push(`${x.toFixed(0)},${y.toFixed(0)}`);
  }
  return `M0,${altura} L${pontos.join(" L")} L${largura},${altura} Z`;
}

for (const [i, [arquivo, rotulo, w, h]] of fotos.entries()) {
  const rnd = aleatorio(i * 7919 + 13);
  const camadas = [
    ["#C9B9A6", 0.55, 0.22],
    ["#9C7A62", 0.68, 0.18],
    ["#6E3B26", 0.8, 0.14],
    ["#403A34", 0.92, 0.1],
  ];
  const caminhos = camadas
    .map(([cor, base, amp]) => `<path d="${serra(w, h, h * base, h * amp, rnd)}" fill="${cor}"/>`)
    .join("");
  const fonte = Math.round(Math.min(w, h) * 0.055);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="#E9E1D6"/>
    ${caminhos}
    <rect x="${fonte}" y="${fonte}" width="${fonte * 12}" height="${fonte * 2.6}" fill="#FAFAF7"/>
    <text x="${fonte * 1.6}" y="${fonte * 2.15}" font-family="DejaVu Sans, sans-serif" font-size="${fonte}" fill="#403A34">Foto de exemplo</text>
    <text x="${fonte * 1.6}" y="${fonte * 3.15}" font-family="DejaVu Sans, sans-serif" font-size="${fonte * 0.7}" fill="#5A534B">${rotulo}</text>
  </svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 85 }).toFile(path.join(destino, `${arquivo}.jpg`));
  console.log("gerada:", arquivo);
}
