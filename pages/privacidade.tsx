import { Cabecalho } from "@/components/Cabecalho";
import { Exemplo } from "@/components/Exemplo";
import { Rodape } from "@/components/Rodape";
import { Seo } from "@/components/Seo";
import { legal } from "@/content/legal";
import { site } from "@/content/site";

export default function Privacidade() {
  return (
    <>
      <Seo
        titulo={`Privacidade e termos de uso | ${site.nome}`}
        descricao={`Como o site da ${site.nome} trata dados pessoais e as condições de uso do site.`}
        caminho="/privacidade/"
      />
      <Cabecalho />
      <main id="conteudo" tabIndex={-1} className="pagina-texto">
        <div className="conteiner">
          <h1>Privacidade e termos de uso</h1>
          <p className="atualizado">
            Versão {legal.versao}, atualizada em {legal.atualizadoEm}.
          </p>
          <Exemplo ativo={!legal.revisadoPorAdvogado || site.responsavel.exemplo || site.contatoPrivacidade.exemplo} />

          <h2>Resumo</h2>
          <p>
            Este site só apresenta a fazenda. Ele não tem formulário, cadastro, login nem pagamento, e não usa
            ferramentas de análise de visitas nem anúncios. O contato acontece fora do site, no WhatsApp.
          </p>

          <h2>Quem é o responsável</h2>
          <p>{site.responsavel.nome}.</p>
          <p>Contato para assuntos de privacidade: {site.contatoPrivacidade.texto}.</p>

          <h2>Quais dados são tratados e para quê</h2>
          <ul>
            <li>
              <strong>Dados técnicos da visita</strong> (endereço IP, navegador, página acessada, data e hora): ficam
              nos registros do servidor da hospedagem, para manter o site no ar e investigar ataques. A fazenda não usa
              esses dados para identificar visitantes.
            </li>
            <li>
              <strong>Conversa no WhatsApp</strong>: ao tocar no botão de WhatsApp, você sai do site e abre uma
              conversa no aplicativo. A fazenda recebe o seu número, o seu nome de perfil e as mensagens que você
              enviar, e usa esses dados só para responder sobre datas e orçamento do seu evento. O WhatsApp é um
              serviço da Meta e segue a política de privacidade dela.
            </li>
            <li>
              <strong>Mapa</strong>: o mapa do Google só carrega se você tocar em &quot;Mostrar mapa&quot;. A partir daí, o
              Google pode gravar cookies e receber o seu IP, conforme a política de privacidade do Google.
            </li>
          </ul>

          <h2>Cookies</h2>
          <p>
            O site não grava cookies próprios. Cookies de terceiros só aparecem se você escolher carregar o mapa do
            Google. Para desfazer, apague os cookies do Google no seu navegador.
          </p>

          <h2>Por quanto tempo os dados ficam guardados</h2>
          <ul>
            <li>Registros técnicos do servidor: pelo prazo da hospedagem, no máximo 6 meses (a confirmar com a hospedagem).</li>
            <li>Conversas no WhatsApp: enquanto durar o atendimento e a organização do evento, e depois o tempo exigido por obrigações legais.</li>
          </ul>

          <h2>Com quem os dados são compartilhados</h2>
          <p>
            Com a empresa de hospedagem do site e, se você usar, com a Meta (WhatsApp) e o Google (mapa). Esses
            serviços podem guardar dados fora do Brasil, com as proteções previstas na LGPD.
          </p>

          <h2>Seus direitos</h2>
          <p>
            Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir confirmação de que tratamos dados
            seus, acesso, correção, exclusão, informação sobre compartilhamento e revogação de consentimento. Faça o
            pedido pelo contato de privacidade acima. A resposta é dada em até 15 dias. Você também pode reclamar à
            Autoridade Nacional de Proteção de Dados (ANPD).
          </p>

          <h2>Termos de uso</h2>
          <ul>
            <li>As informações do site são de apresentação. Datas livres, valores e condições só valem depois de confirmados pela equipe da fazenda.</li>
            <li>As fotos e os textos pertencem à {site.nome} ou aos seus autores. Não reutilize sem autorização.</li>
            <li>Os links para WhatsApp, Google Maps, Waze e Instagram levam a serviços de outras empresas, com os próprios termos.</li>
            <li>Estes termos seguem a lei brasileira.</li>
          </ul>
        </div>
      </main>
      <Rodape />
    </>
  );
}
