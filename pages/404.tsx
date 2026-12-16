import Link from "next/link";
import { BotaoWhatsapp } from "@/components/BotaoWhatsapp";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { Seo } from "@/components/Seo";
import { site } from "@/content/site";

export default function NaoEncontrada() {
  return (
    <>
      <Seo titulo={`Página não encontrada | ${site.nome}`} descricao="Esta página não existe." caminho="/404/" indexar={false} />
      <Cabecalho />
      <main id="conteudo" tabIndex={-1} className="pagina-texto">
        <div className="conteiner">
          <h1>Página não encontrada</h1>
          <p>O endereço pode ter sido digitado errado ou a página mudou de lugar. Tudo sobre a fazenda está na página inicial.</p>
          <p className="rotas">
            <Link className="botao botao-secundario" href="/">
              Ir para a página inicial
            </Link>
            <BotaoWhatsapp />
          </p>
        </div>
      </main>
      <Rodape />
    </>
  );
}
