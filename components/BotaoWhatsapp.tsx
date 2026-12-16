import { forwardRef } from "react";
import { site } from "@/content/site";
import { linkWhatsapp } from "@/lib/whatsapp";
import { IconeWhatsapp } from "./Icones";

interface Props {
  texto?: string;
  className?: string;
}

/** A ação principal do site: abre o WhatsApp com a mensagem pronta. */
export const BotaoWhatsapp = forwardRef<HTMLAnchorElement, Props>(function BotaoWhatsapp(
  { texto = "Consultar datas no WhatsApp", className },
  ref,
) {
  return (
    <a
      ref={ref}
      className={["botao botao-principal", className].filter(Boolean).join(" ")}
      href={linkWhatsapp(site.whatsapp, site.mensagemWhatsapp)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <IconeWhatsapp />
      {texto}
      <span className="visualmente-oculto"> (abre em nova aba)</span>
    </a>
  );
});
