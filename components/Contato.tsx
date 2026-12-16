import { site } from "@/content/site";
import { formatarTelefoneBR } from "@/lib/telefone";
import { BotaoWhatsapp } from "./BotaoWhatsapp";
import { Exemplo } from "./Exemplo";

export function Contato() {
  const telefone = site.whatsapp ? formatarTelefoneBR(site.whatsapp) : null;
  return (
    <section id="contato" className="secao contato fundo-terra" aria-labelledby="titulo-contato">
      <div className="conteiner contato-grade">
        <div className="contato-texto" data-cta-contato>
          <h2 id="titulo-contato">Consulte a data do seu evento</h2>
          <p>A conversa no WhatsApp já começa com a mensagem pronta. É só enviar, e a equipe da fazenda responde com as datas livres.</p>
          <BotaoWhatsapp />
        </div>
        <div className="contato-info">
          {telefone && (
            <div>
              <h3>WhatsApp</h3>
              <p>{telefone}</p>
            </div>
          )}
          <div>
            <h3>Horário de atendimento</h3>
            <Exemplo ativo={site.horario.exemplo} />
            <ul>
              {site.horario.itens.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          {site.instagram && (
            <div>
              <h3>Instagram</h3>
              <a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noopener noreferrer">
                @{site.instagram}
                <span className="visualmente-oculto"> (abre em nova aba)</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
