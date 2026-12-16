/** Marca visível de conteúdo provisório (DES-24). Some quando o dado real entra. */
export function Exemplo({ ativo, className }: { ativo: boolean; className?: string }) {
  if (!ativo) return null;
  return <p className={["exemplo", className].filter(Boolean).join(" ")}>Conteúdo de exemplo</p>;
}
