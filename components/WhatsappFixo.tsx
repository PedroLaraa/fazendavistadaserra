import { useEffect, useState } from "react";
import { BotaoWhatsapp } from "./BotaoWhatsapp";

/**
 * Botão de WhatsApp sempre à mão (proposta comercial), na zona do polegar
 * no celular (UX-05). Fica escondido só enquanto outro botão de WhatsApp
 * igual já está na tela (abertura e contato), para não haver dois
 * destaques competindo (UX-04).
 */
export function WhatsappFixo() {
  const [oculto, setOculto] = useState(true);

  useEffect(() => {
    const alvos = document.querySelectorAll("[data-cta-abertura], [data-cta-contato]");
    if (alvos.length === 0) return;
    const visiveis = new Set<Element>();
    const observador = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) visiveis.add(e.target);
        else visiveis.delete(e.target);
      }
      setOculto(visiveis.size > 0);
    });
    alvos.forEach((a) => observador.observe(a));
    return () => observador.disconnect();
  }, []);

  return (
    <div className="whatsapp-fixo" data-oculto={oculto} aria-hidden={oculto} inert={oculto}>
      <BotaoWhatsapp className="whatsapp-fixo-botao" />
    </div>
  );
}
