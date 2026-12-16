import { site } from "@/content/site";
import { Exemplo } from "./Exemplo";

export function Espaco() {
  const { espaco } = site;
  return (
    <section id="espaco" className="secao" aria-labelledby="titulo-espaco">
      <div className="conteiner duas-colunas">
        <div>
          <h2 id="titulo-espaco">O espaço</h2>
          <Exemplo ativo={espaco.exemplo} />
          <div className="texto-corrido">
            {espaco.texto.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div>
          <h3 className="visualmente-oculto">Ambientes</h3>
          <ul className="ambientes">
            {espaco.ambientes.map((a) => (
              <li key={a.nome}>
                <strong>{a.nome}</strong>
                <span>{a.detalhe}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
