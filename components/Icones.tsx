// Ícones lineares, 24px, traço de 1,5px (DES-23). Todos decorativos: o texto
// ao lado (ou o aria-label do botão) é que dá o significado.
import type { SVGProps } from "react";

function Base(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="icone"
      {...props}
    />
  );
}

export function IconeWhatsapp() {
  return (
    <Base>
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9 8.5c0 3.3 2.7 6.5 6.5 6.5l1-1.6-2-1-1 .9c-1.2-.5-2.2-1.5-2.7-2.7l.9-1-1-2z" />
    </Base>
  );
}

export function IconeMenu() {
  return (
    <Base>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Base>
  );
}

export function IconeFechar() {
  return (
    <Base>
      <path d="M6 6l12 12M18 6L6 18" />
    </Base>
  );
}

export function IconeAnterior() {
  return (
    <Base>
      <path d="M15 5l-7 7 7 7" />
    </Base>
  );
}

export function IconeProximo() {
  return (
    <Base>
      <path d="M9 5l7 7-7 7" />
    </Base>
  );
}

/** Símbolo provisório (perfil da serra) até a fazenda enviar o logotipo. */
export function SimboloSerra() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M2 24l7-10 5 6 6-11 10 15" />
      <path d="M2 28h28" />
    </svg>
  );
}
