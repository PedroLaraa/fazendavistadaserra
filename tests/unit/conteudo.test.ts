import { existsSync } from "node:fs";
import path from "node:path";
import { site } from "@/content/site";
import { dadosFoto, srcPadrao, srcSet } from "@/lib/fotos";

describe("conteúdo do site", () => {
  const todas = [site.hero, ...site.fotos];

  it("toda foto citada foi otimizada e existe em public/fotos (PERF-01)", () => {
    for (const f of todas) {
      const d = dadosFoto(f.arquivo);
      expect(d.largura).toBeGreaterThan(0);
      for (const formato of ["avif", "webp"] as const) {
        for (const parte of srcSet(f.arquivo, formato).split(", ")) {
          const url = parte.split(" ")[0];
          expect(existsSync(path.join("public", url)), url).toBe(true);
        }
      }
      expect(existsSync(path.join("public", srcPadrao(f.arquivo)))).toBe(true);
    }
  });

  it("toda foto tem texto alternativo (A11Y-02)", () => {
    for (const f of todas) expect(f.alt.trim().length).toBeGreaterThan(10);
  });

  it("foto de exemplo é anunciada como exemplo no alt (DES-24)", () => {
    for (const f of todas) if (f.exemplo) expect(f.alt).toMatch(/exemplo/i);
  });

  it("sem emoji nos textos (DES-10, DES-11)", () => {
    const texto = JSON.stringify(site);
    expect(texto).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});
