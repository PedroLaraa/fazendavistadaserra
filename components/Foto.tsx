import { dadosFoto, srcPadrao, srcSet } from "@/lib/fotos";

interface Props {
  arquivo: string;
  alt: string;
  /** Atributo sizes: quanto da tela a foto ocupa. */
  sizes: string;
  /** true só para a foto principal da abertura (PERF-02). */
  prioridade?: boolean;
  maximo?: number;
}

/** Foto em AVIF com WebP de reserva, srcset e dimensões fixas (PERF-01, PERF-02). */
export function Foto({ arquivo, alt, sizes, prioridade = false, maximo }: Props) {
  const { largura, altura } = dadosFoto(arquivo);
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(arquivo, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(arquivo, "webp")} sizes={sizes} />
      <img
        src={srcPadrao(arquivo, maximo)}
        alt={alt}
        width={largura}
        height={altura}
        loading={prioridade ? "eager" : "lazy"}
        fetchPriority={prioridade ? "high" : "auto"}
        decoding={prioridade ? "sync" : "async"}
      />
    </picture>
  );
}
