import { site } from "@/content/site";
import { BotaoWhatsapp } from "./BotaoWhatsapp";
import { Exemplo } from "./Exemplo";
import { Foto } from "./Foto";

export function Abertura() {
  return (
    <section id="inicio" className="abertura fundo-terra" aria-labelledby="titulo-abertura">
      <div className="abertura-grade">
        <div className="abertura-foto">
          <Foto
            arquivo={site.hero.arquivo}
            alt={site.hero.alt}
            sizes="(min-width: 64rem) 58vw, 100vw"
            maximo={1800}
            prioridade
          />
          <Exemplo ativo={site.hero.exemplo} className="exemplo-foto" />
        </div>
        <div className="abertura-texto">
          <h1 id="titulo-abertura">{site.nome}</h1>
          <p className="abertura-sub">Espaço de eventos com hospedagem em {site.cidade}, cercado de natureza e com vista para a serra.</p>
          <div className="abertura-acoes" data-cta-abertura>
            <BotaoWhatsapp />
            <a className="botao botao-secundario" href="#galeria">
              Ver fotos do espaço
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Perfil da serra: separa a abertura do conteúdo. Decorativo (alt vazio). */
export function LinhaDaSerra() {
  return (
    <svg className="serra" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M0 0h1440v58l-60-22-70 30-90-46-80 40-64-18-76 52-70-36-88 30-74-44-72 50-66-22-84 34-78-48-70 46-70-26-66 38-72-30-70 26-58-20-62 18V0Z"
      />
    </svg>
  );
}
