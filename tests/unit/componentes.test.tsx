import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Cabecalho } from "@/components/Cabecalho";
import { ComoChegar } from "@/components/ComoChegar";
import { Galeria, filtrarFotos } from "@/components/Galeria";
import { site, type FotoInfo } from "@/content/site";

// jsdom não implementa <dialog>.showModal()
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
});

describe("Cabecalho", () => {
  it("abre e fecha o menu com o botão e com Esc (A11Y-03)", async () => {
    const user = userEvent.setup();
    render(<Cabecalho />);
    const botao = screen.getByRole("button", { name: /menu/i });
    expect(botao).toHaveAttribute("aria-expanded", "false");
    await user.click(botao);
    expect(botao).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: /menu/i })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: /menu/i })).toHaveFocus();
  });

  it("tem no máximo 7 itens e todos apontam para seções que existem (UX-01, DES-19)", () => {
    render(<Cabecalho />);
    const nav = screen.getByRole("navigation", { name: "Principal" });
    const links = within(nav).getAllByRole("link");
    expect(links.length).toBeLessThanOrEqual(7);
    const ancoras = links.map((l) => l.getAttribute("href")!).filter((h) => h.includes("#"));
    expect(ancoras).toEqual(["/#espaco", "/#eventos", "/#galeria", "/#como-chegar", "/#contato"]);
  });
});

describe("Galeria", () => {
  it("filtra por categoria", () => {
    expect(filtrarFotos(site.fotos, "eventos").every((f) => f.categoria === "eventos")).toBe(true);
    expect(filtrarFotos(site.fotos, "todas")).toHaveLength(site.fotos.length);
  });

  it("botões de filtro funcionam e mostram o estado (DES-19)", async () => {
    const user = userEvent.setup();
    render(<Galeria />);
    const eventos = screen.getByRole("button", { name: "Eventos" });
    await user.click(eventos);
    expect(eventos).toHaveAttribute("aria-pressed", "true");
    const qtd = filtrarFotos(site.fotos, "eventos").length;
    expect(screen.getAllByRole("button", { name: /ampliar foto/i })).toHaveLength(Math.min(qtd, 6));
  });

  it("'Ver mais fotos' mostra todas", async () => {
    const user = userEvent.setup();
    render(<Galeria />);
    await user.click(screen.getByRole("button", { name: "Ver mais fotos" }));
    expect(screen.getAllByRole("button", { name: /ampliar foto/i })).toHaveLength(site.fotos.length);
    expect(screen.queryByRole("button", { name: "Ver mais fotos" })).toBeNull();
  });

  it("abre o visualizador, navega e fecha", async () => {
    const user = userEvent.setup();
    render(<Galeria />);
    await user.click(screen.getAllByRole("button", { name: /ampliar foto/i })[0]);
    expect(screen.getByText(`Foto 1 de ${site.fotos.length}`)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Próxima foto" }));
    expect(screen.getByText(`Foto 2 de ${site.fotos.length}`)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Foto anterior" }));
    await user.click(screen.getByRole("button", { name: "Foto anterior" }));
    expect(screen.getByText(`Foto ${site.fotos.length} de ${site.fotos.length}`)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Fechar" }));
    expect(screen.queryByText(/Foto \d+ de/)).toBeNull();
  });

  it("estado vazio quando a categoria não tem fotos (UX-20)", async () => {
    const user = userEvent.setup();
    const soAmbientes: FotoInfo[] = site.fotos.filter((f) => f.categoria === "ambientes");
    render(<Galeria fotos={soAmbientes} />);
    await user.click(screen.getByRole("button", { name: "Eventos" }));
    expect(screen.getByText(/ainda não há fotos nesta categoria/i)).toBeInTheDocument();
  });
});

describe("ComoChegar", () => {
  it("só carrega o mapa do Google depois do clique (LGPD-04)", async () => {
    const user = userEvent.setup();
    const { container } = render(<ComoChegar />);
    expect(container.querySelector("iframe")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Mostrar mapa" }));
    expect(container.querySelector("iframe")).not.toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent(/carregando/i);
  });
});
