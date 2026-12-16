// Gera favicon, ícone da tela inicial e imagem de compartilhamento (Open Graph).
// Provisórios: usam o símbolo da serra até a fazenda enviar o logotipo.
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const simbolo = (cor, traco) =>
  `<path d="M2 24l7-10 5 6 6-11 10 15" fill="none" stroke="${cor}" stroke-width="${traco}" stroke-linejoin="round" stroke-linecap="round"/><path d="M2 28h28" stroke="${cor}" stroke-width="${traco}" stroke-linecap="round"/>`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#6e3b26"/><g transform="translate(3 2) scale(0.82)">${simbolo("#fafaf7", 2.5)}</g></svg>`;
await writeFile("public/favicon.svg", favicon);
await sharp(Buffer.from(favicon)).resize(32, 32).png().toFile("public/favicon-32.png");
await sharp(Buffer.from(favicon)).resize(180, 180).png().toFile("public/apple-touch-icon.png");

// favicon.ico com PNG embutido (formato aceito por todos os navegadores atuais)
const png = await sharp(Buffer.from(favicon)).resize(32, 32).png().toBuffer();
const cab = Buffer.alloc(22);
cab.writeUInt16LE(0, 0); cab.writeUInt16LE(1, 2); cab.writeUInt16LE(1, 4);
cab.writeUInt8(32, 6); cab.writeUInt8(32, 7); cab.writeUInt16LE(1, 10); cab.writeUInt16LE(32, 12);
cab.writeUInt32LE(png.length, 14); cab.writeUInt32LE(22, 18);
await writeFile("public/favicon.ico", Buffer.concat([cab, png]));

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#6e3b26"/>
  <path d="M0 630 L0 470 L140 400 L260 450 L420 330 L560 420 L700 360 L860 440 L1000 350 L1200 430 L1200 630Z" fill="#4f2919"/>
  <text x="80" y="200" font-family="DejaVu Serif, serif" font-size="84" fill="#fafaf7">Fazenda Vista da Serra</text>
  <text x="80" y="270" font-family="DejaVu Sans, sans-serif" font-size="36" fill="#f0ece5">Espaço para eventos em Igarapé, MG</text>
</svg>`;
await sharp(Buffer.from(og)).jpeg({ quality: 82 }).toFile("public/og.jpg");
console.log("Ícones e imagem de compartilhamento gerados.");
