import Link from "next/link";
import { site } from "@/content/site";

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="conteiner rodape-grade">
        <p>
          {site.nome}, {site.cidade}
        </p>
        <ul className="rodape-links">
          <li>
            <Link href="/privacidade/">Privacidade e termos de uso</Link>
          </li>
          <li>
            <Link href="/#inicio">Voltar ao topo</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
