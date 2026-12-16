import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { linkWhatsapp } from "@/lib/whatsapp";
import { IconeFechar, IconeMenu, SimboloSerra } from "./Icones";

// 5 itens, na ordem em que aparecem na página (UX-01, UX-03).
export const LINKS_MENU = [
  { href: "/#espaco", rotulo: "O espaço" },
  { href: "/#eventos", rotulo: "Eventos" },
  { href: "/#galeria", rotulo: "Fotos" },
  { href: "/#como-chegar", rotulo: "Como chegar" },
  { href: "/#contato", rotulo: "Contato" },
];

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const botaoRef = useRef<HTMLButtonElement>(null);

  // Esc fecha o menu e devolve o foco ao botão (A11Y-03).
  useEffect(() => {
    if (!aberto) return;
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setAberto(false);
        botaoRef.current?.focus();
      }
    }
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    <header className="cabecalho">
      <div className="conteiner cabecalho-linha">
        <Link className="logo" href="/#inicio">
          <SimboloSerra />
          {site.nome}
        </Link>
        <button
          ref={botaoRef}
          type="button"
          className="menu-botao"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          onClick={() => setAberto((a) => !a)}
        >
          {aberto ? <IconeFechar /> : <IconeMenu />}
          {aberto ? "Fechar" : "Menu"}
        </button>
        <nav id="menu-principal" className="menu" data-aberto={aberto} aria-label="Principal">
          <ul className="menu-lista">
            {LINKS_MENU.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setAberto(false)}>
                  {l.rotulo}
                </Link>
              </li>
            ))}
          </ul>
          <a className="botao botao-principal" href={linkWhatsapp(site.whatsapp, site.mensagemWhatsapp)} rel="noopener noreferrer" target="_blank">
            Consultar datas
            <span className="visualmente-oculto"> no WhatsApp (abre em nova aba)</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
