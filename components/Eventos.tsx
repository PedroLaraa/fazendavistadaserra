import { site } from "@/content/site";
import { BotaoWhatsapp } from "./BotaoWhatsapp";
import { Exemplo } from "./Exemplo";

export function Eventos() {
  return (
    <section id="eventos" className="secao secao-alternada" aria-labelledby="titulo-eventos">
      <div className="conteiner duas-colunas">
        <div>
          <h2 id="titulo-eventos">Eventos que a fazenda recebe</h2>
          <p className="secao-intro">Não achou o seu tipo de evento? Pergunte pelo WhatsApp.</p>
          <div className="eventos-cta">
            <BotaoWhatsapp texto="Perguntar pelo WhatsApp" />
          </div>
        </div>
        <div>
          <Exemplo ativo={site.eventos.exemplo} />
          <ul className="lista-eventos">
            {site.eventos.itens.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
