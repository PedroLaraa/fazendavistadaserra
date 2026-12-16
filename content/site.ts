/**
 * Todo o conteúdo editável do site fica neste arquivo.
 *
 * Regra: nenhum dado é inventado. Enquanto a fazenda não enviar o material,
 * os campos ficam como `null` (o site esconde o que não existe) ou levam
 * `exemplo: true`, que mostra o aviso "Conteúdo de exemplo" na página.
 * O comando `npm run build:producao` falha enquanto houver exemplo ou
 * campo obrigatório vazio, para que nada provisório vá ao ar.
 */

export type Categoria = "ambientes" | "eventos";

export interface FotoInfo {
  /** Nome do arquivo em fotos-originais/, sem extensão. */
  arquivo: string;
  /** Descrição da foto para leitores de tela (A11Y-02). */
  alt: string;
  categoria: Categoria;
  exemplo: boolean;
}

export interface Bloco<T> {
  exemplo: boolean;
  itens: T;
}

export const site = {
  nome: "Fazenda Vista da Serra",
  cidade: "Igarapé, MG",
  descricaoSeo:
    "Espaço para eventos em Igarapé, MG. Veja fotos dos ambientes, os tipos de evento e consulte datas pelo WhatsApp.",

  /**
   * WhatsApp da fazenda, só dígitos com DDI e DDD (ex.: "5531999999999").
   * Enquanto for null, o botão abre o WhatsApp para o visitante escolher o
   * contato, sem mandar mensagem a um número desconhecido.
   */
  whatsapp: null as string | null,
  mensagemWhatsapp:
    "Olá! Vi o site da Fazenda Vista da Serra e gostaria de consultar datas para um evento.",

  /** Horário de atendimento. */
  horario: {
    exemplo: true,
    itens: ["Segunda a sexta, das 9h às 18h", "Sábado, das 9h às 12h"],
  } as Bloco<string[]>,

  /** Perfil do Instagram, sem @ (ex.: "fazendavistadaserra"). null esconde o link. */
  instagram: "vistadaserraigarape" as string | null,

  endereco: {
    exemplo: true,
    /** Linha exibida na página. */
    linhas: ["Endereço completo a confirmar", "Igarapé, MG"],
    /** Texto usado para buscar no mapa e nas rotas. Troque pelo endereço completo ou coordenadas. */
    buscaMapa: "Igarapé, MG",
  },

  espaco: {
    exemplo: true,
    texto: [
      "Texto de exemplo. Aqui entra a apresentação da fazenda: a vista para a serra, o clima do lugar e o que torna o espaço bom para celebrar.",
      "Peça à fazenda duas ou três frases sobre a história do lugar e sobre a estrutura disponível.",
    ],
    ambientes: [
      { nome: "Salão de festas", detalhe: "Capacidade a confirmar" },
      { nome: "Área verde com vista para a serra", detalhe: "Para cerimônias ao ar livre" },
      { nome: "Cozinha de apoio", detalhe: "Para o bufê contratado" },
      { nome: "Estacionamento", detalhe: "Número de vagas a confirmar" },
    ],
  },

  eventos: {
    exemplo: true,
    itens: ["Casamentos", "Aniversários", "Formaturas", "Eventos de empresa", "Batizados e almoços em família"],
  } as Bloco<string[]>,

  hero: {
    arquivo: "exemplo-vista",
    alt: "Foto de exemplo: vista da serra a partir da fazenda (substituir pela foto real)",
    exemplo: true,
  },

  fotos: [
    { arquivo: "exemplo-salao", alt: "Foto de exemplo: salão de festas (substituir)", categoria: "ambientes", exemplo: true },
    { arquivo: "exemplo-area-verde", alt: "Foto de exemplo: área verde (substituir)", categoria: "ambientes", exemplo: true },
    { arquivo: "exemplo-casamento", alt: "Foto de exemplo: cerimônia de casamento (substituir)", categoria: "eventos", exemplo: true },
    { arquivo: "exemplo-varanda", alt: "Foto de exemplo: varanda da sede (substituir)", categoria: "ambientes", exemplo: true },
    { arquivo: "exemplo-mesa-posta", alt: "Foto de exemplo: mesa posta para festa (substituir)", categoria: "eventos", exemplo: true },
    { arquivo: "exemplo-por-do-sol", alt: "Foto de exemplo: pôr do sol na serra (substituir)", categoria: "ambientes", exemplo: true },
    { arquivo: "exemplo-aniversario", alt: "Foto de exemplo: festa de aniversário (substituir)", categoria: "eventos", exemplo: true },
    { arquivo: "exemplo-estacionamento", alt: "Foto de exemplo: entrada e estacionamento (substituir)", categoria: "ambientes", exemplo: true },
    { arquivo: "exemplo-pista", alt: "Foto de exemplo: pista de dança (substituir)", categoria: "eventos", exemplo: true },
  ] as FotoInfo[],

  /** Contato para assuntos de privacidade (LGPD-10). */
  contatoPrivacidade: {
    exemplo: true,
    texto: "E-mail de privacidade a definir pela fazenda",
  },

  /** Dados do responsável pelo site, exibidos na política. */
  responsavel: {
    exemplo: true,
    nome: "Fazenda Vista da Serra (razão social e CNPJ a confirmar)",
  },
};

/** Quantas fotos a galeria mostra antes do botão "Ver mais fotos". */
export const FOTOS_INICIAIS = 6;
