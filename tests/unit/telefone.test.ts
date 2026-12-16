import { formatarTelefoneBR, normalizarTelefoneBR } from "@/lib/telefone";

describe("normalizarTelefoneBR (UX-08)", () => {
  it.each([
    ["(31) 99999-8888", "5531999998888"],
    ["+55 31 99999 8888", "5531999998888"],
    ["31999998888", "5531999998888"],
    ["031999998888", "5531999998888"],
    ["0055 31 99999-8888", "5531999998888"],
    ["  31 3333-4444 ", "553133334444"],
    ["5531999998888", "5531999998888"],
  ])("aceita %s", (entrada, esperado) => {
    expect(normalizarTelefoneBR(entrada)).toBe(esperado);
  });

  it.each(["", "123", "(31) 89999-8888", "00 31 9999", "(10) 99999-8888", "abc", "55 31 99999 88889"])(
    "recusa %s",
    (entrada) => {
      expect(normalizarTelefoneBR(entrada)).toBeNull();
    },
  );
});

describe("formatarTelefoneBR (UX-02)", () => {
  it("formata celular em grupos", () => {
    expect(formatarTelefoneBR("5531999998888")).toBe("(31) 99999-8888");
  });
  it("formata fixo em grupos", () => {
    expect(formatarTelefoneBR("3133334444")).toBe("(31) 3333-4444");
  });
});
