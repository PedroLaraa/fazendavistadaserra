import { linkWhatsapp } from "@/lib/whatsapp";
import { linkGoogleMaps, linkWaze, urlMapaIncorporado } from "@/lib/mapa";

const msg = "Olá! Vi o site da Fazenda Vista da Serra e gostaria de consultar datas para um evento.";

describe("linkWhatsapp", () => {
  it("monta o link com número normalizado e mensagem codificada", () => {
    const url = new URL(linkWhatsapp("(31) 99999-8888", msg));
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/5531999998888");
    expect(url.searchParams.get("text")).toBe(msg);
  });

  it("sem número válido, deixa o visitante escolher o contato", () => {
    expect(linkWhatsapp(null, msg)).toMatch(/^https:\/\/wa\.me\/\?text=/);
    expect(linkWhatsapp("123", msg)).toMatch(/^https:\/\/wa\.me\/\?text=/);
  });

  it("não deixa a mensagem injetar parâmetros", () => {
    const url = new URL(linkWhatsapp(null, "oi&phone=5511999999999#x"));
    expect(url.searchParams.get("text")).toBe("oi&phone=5511999999999#x");
    expect(url.searchParams.get("phone")).toBeNull();
  });
});

describe("links de mapa", () => {
  it("codificam o endereço", () => {
    expect(linkGoogleMaps("Igarapé, MG")).toBe("https://www.google.com/maps/search/?api=1&query=Igarap%C3%A9%2C%20MG");
    expect(linkWaze("Igarapé, MG")).toContain("q=Igarap%C3%A9%2C%20MG");
    expect(urlMapaIncorporado("Igarapé, MG")).toMatch(/^https:\/\/www\.google\.com\/maps\?q=/);
  });
});
