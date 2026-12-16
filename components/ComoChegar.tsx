import { useState } from "react";
import { site } from "@/content/site";
import { linkGoogleMaps, linkWaze, urlMapaIncorporado } from "@/lib/mapa";
import { Exemplo } from "./Exemplo";

type EstadoMapa = "oculto" | "carregando" | "pronto";

export function ComoChegar() {
  const [mapa, setMapa] = useState<EstadoMapa>("oculto");
  const { endereco } = site;

  return (
    <section id="como-chegar" className="secao secao-alternada" aria-labelledby="titulo-chegar">
      <div className="conteiner duas-colunas">
        <div>
          <h2 id="titulo-chegar">Como chegar</h2>
          <Exemplo ativo={endereco.exemplo} />
          <address className="endereco">
            {endereco.linhas.map((l) => (
              <span key={l}>
                {l}
                <br />
              </span>
            ))}
          </address>
          <div className="rotas">
            <a className="botao botao-secundario" href={linkGoogleMaps(endereco.buscaMapa)} target="_blank" rel="noopener noreferrer">
              Abrir no Google Maps<span className="visualmente-oculto"> (abre em nova aba)</span>
            </a>
            <a className="botao botao-secundario" href={linkWaze(endereco.buscaMapa)} target="_blank" rel="noopener noreferrer">
              Abrir no Waze<span className="visualmente-oculto"> (abre em nova aba)</span>
            </a>
          </div>
        </div>

        {/* O mapa do Google grava cookies. Só carrega quando o visitante pede (LGPD-04). */}
        <div className="mapa">
          {mapa === "oculto" ? (
            <div className="mapa-aviso">
              <p>O mapa é do Google. Ao mostrar, o Google pode gravar cookies no seu navegador.</p>
              <button type="button" className="botao botao-secundario" onClick={() => setMapa("carregando")}>
                Mostrar mapa
              </button>
            </div>
          ) : (
            <div>
              <iframe
                title={`Mapa: ${endereco.buscaMapa}`}
                src={urlMapaIncorporado(endereco.buscaMapa)}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                onLoad={() => setMapa("pronto")}
              />
              <p className="mapa-estado" role="status">
                {mapa === "carregando"
                  ? "Carregando o mapa..."
                  : "Se o mapa não aparecer, use os botões Google Maps ou Waze."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
