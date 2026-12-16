import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FOTOS_INICIAIS, site, type Categoria, type FotoInfo } from "@/content/site";
import { srcPadrao } from "@/lib/fotos";
import { Exemplo } from "./Exemplo";
import { Foto } from "./Foto";
import { IconeAnterior, IconeFechar, IconeProximo } from "./Icones";

type Filtro = "todas" | Categoria;

const FILTROS: { valor: Filtro; rotulo: string }[] = [
  { valor: "todas", rotulo: "Todas" },
  { valor: "ambientes", rotulo: "Ambientes" },
  { valor: "eventos", rotulo: "Eventos" },
];

export function filtrarFotos(fotos: FotoInfo[], filtro: Filtro): FotoInfo[] {
  return filtro === "todas" ? fotos : fotos.filter((f) => f.categoria === filtro);
}

export function Galeria({ fotos = site.fotos }: { fotos?: FotoInfo[] }) {
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [todas, setTodas] = useState(false);
  const [aberta, setAberta] = useState<number | null>(null);
  const dialogoRef = useRef<HTMLDialogElement>(null);

  const filtradas = useMemo(() => filtrarFotos(fotos, filtro), [fotos, filtro]);
  const visiveis = todas ? filtradas : filtradas.slice(0, FOTOS_INICIAIS);
  const temExemplo = fotos.some((f) => f.exemplo);
  const atual = aberta === null ? null : filtradas[aberta];

  const abrir = (i: number) => {
    setAberta(i);
    dialogoRef.current?.showModal();
  };
  const fechar = () => dialogoRef.current?.close();
  const mover = useCallback(
    (passo: number) =>
      setAberta((i) => (i === null ? null : (i + passo + filtradas.length) % filtradas.length)),
    [filtradas.length],
  );

  // Setas do teclado trocam a foto enquanto o visualizador está aberto.
  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (!dialogo) return;
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    }
    dialogo.addEventListener("keydown", aoTeclar);
    return () => dialogo.removeEventListener("keydown", aoTeclar);
  }, [mover]);

  const rotuloFiltro = FILTROS.find((f) => f.valor === filtro)?.rotulo.toLowerCase();

  return (
    <section id="galeria" className="secao" aria-labelledby="titulo-galeria">
      <div className="conteiner">
        <div className="galeria-topo">
          <div>
            <h2 id="titulo-galeria">Fotos da fazenda</h2>
            {temExemplo && <Exemplo ativo />}
          </div>
          <div className="filtros" role="group" aria-label="Filtrar fotos">
            {FILTROS.map((f) => (
              <button
                key={f.valor}
                type="button"
                className="filtro"
                aria-pressed={filtro === f.valor}
                onClick={() => {
                  setFiltro(f.valor);
                  setTodas(false);
                }}
              >
                {f.rotulo}
              </button>
            ))}
          </div>
        </div>

        <p className="visualmente-oculto" aria-live="polite">
          {filtro === "todas"
            ? `Mostrando ${visiveis.length} de ${filtradas.length} fotos`
            : `Mostrando ${visiveis.length} de ${filtradas.length} fotos de ${rotuloFiltro}`}
        </p>

        {filtradas.length === 0 ? (
          <p className="galeria-vazia">Ainda não há fotos nesta categoria. Veja as outras ou peça mais fotos pelo WhatsApp.</p>
        ) : (
          <ul className="grade-fotos">
            {visiveis.map((f, i) => (
              <li key={f.arquivo}>
                <button type="button" className="miniatura" onClick={() => abrir(i)}>
                  <Foto arquivo={f.arquivo} alt={f.alt} sizes="(min-width: 72rem) 23rem, (min-width: 48rem) 33vw, 50vw" maximo={800} />
                  <span className="visualmente-oculto">Ampliar foto</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="galeria-rodape">
          <span>
            {visiveis.length} de {filtradas.length} fotos
          </span>
          {!todas && filtradas.length > FOTOS_INICIAIS && (
            <button type="button" className="botao botao-secundario" onClick={() => setTodas(true)}>
              Ver mais fotos
            </button>
          )}
        </div>
      </div>

      <dialog
        ref={dialogoRef}
        className="visualizador"
        aria-label="Visualizador de fotos"
        onClose={() => setAberta(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) fechar();
        }}
      >
        {atual && aberta !== null && (
          <>
            <div className="visualizador-barra">
              <span aria-live="polite">
                Foto {aberta + 1} de {filtradas.length}
              </span>
              <div className="visualizador-navegacao">
                <button type="button" className="botao-icone" onClick={() => mover(-1)} aria-label="Foto anterior">
                  <IconeAnterior />
                </button>
                <button type="button" className="botao-icone" onClick={() => mover(1)} aria-label="Próxima foto">
                  <IconeProximo />
                </button>
                <button type="button" className="botao-icone" onClick={fechar} aria-label="Fechar" autoFocus>
                  <IconeFechar />
                </button>
              </div>
            </div>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={srcPadrao(atual.arquivo, 1800)} alt={atual.alt} />
              <figcaption>{atual.alt}</figcaption>
            </figure>
          </>
        )}
      </dialog>
    </section>
  );
}
