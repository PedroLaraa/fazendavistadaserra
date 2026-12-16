import manifesto from "@/content/fotos.gerado.json";

export interface FotoGerada {
  largura: number;
  altura: number;
  larguras: number[];
  hash: string;
}

const fotos = manifesto as Record<string, FotoGerada>;

export function dadosFoto(arquivo: string): FotoGerada {
  const dados = fotos[arquivo];
  if (!dados) {
    throw new Error(`Foto "${arquivo}" não encontrada. Coloque-a em fotos-originais/ e rode npm run fotos.`);
  }
  return dados;
}

export function srcSet(arquivo: string, formato: "avif" | "webp"): string {
  const { larguras, hash } = dadosFoto(arquivo);
  return larguras.map((l) => `/fotos/${arquivo}-${l}-${hash}.${formato} ${l}w`).join(", ");
}

/** Maior versão gerada até `maximo` pixels de largura. */
export function srcPadrao(arquivo: string, maximo = 1200): string {
  const { larguras, hash } = dadosFoto(arquivo);
  const escolhida = [...larguras].reverse().find((l) => l <= maximo) ?? larguras[0];
  return `/fotos/${arquivo}-${escolhida}-${hash}.webp`;
}
