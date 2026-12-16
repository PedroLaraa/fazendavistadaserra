import { Abertura, LinhaDaSerra } from "@/components/Abertura";
import { Cabecalho } from "@/components/Cabecalho";
import { ComoChegar } from "@/components/ComoChegar";
import { Contato } from "@/components/Contato";
import { Espaco } from "@/components/Espaco";
import { Eventos } from "@/components/Eventos";
import { Galeria } from "@/components/Galeria";
import { Rodape } from "@/components/Rodape";
import { Seo } from "@/components/Seo";
import { WhatsappFixo } from "@/components/WhatsappFixo";
import { site } from "@/content/site";

export default function Inicio() {
  return (
    <>
      <Seo titulo={`${site.nome} | Eventos e hospedagem em ${site.cidade}`} descricao={site.descricaoSeo} caminho="/" />
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        <Abertura />
        <LinhaDaSerra />
        <Espaco />
        <Eventos />
        <Galeria />
        <ComoChegar />
        <Contato />
      </main>
      <Rodape />
      <WhatsappFixo />
    </>
  );
}
