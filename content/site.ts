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

/*
 * Fontes dos dados (consultadas em 16/12/2026):
 * - Perfil da fazenda no Google (endereço, telefone, nota e fotos publicadas pelo proprietário)
 * - Instagram @vistadaserraigarape (bio, destaques e posts: WhatsApp, endereço, tipos de evento)
 * - Anúncio da fazenda no Airbnb (vista para a Pedra Grande, 5 quartos e 4 banheiros)
 * - Reportagem em vídeo do perfil @igarape_online_noticias (cascata, campo society, salão de festas)
 * Detalhes em RELATORIO.md, seção "Fontes do conteúdo".
 */
export const site = {
  nome: "Fazenda Vista da Serra",
  cidade: "Igarapé, MG",
  descricaoSeo:
    "Espaço de eventos com hospedagem em Igarapé, MG, com vista para a Pedra Grande. Casamentos, 15 anos, aniversários e confraternizações. Consulte datas pelo WhatsApp.",

  /** WhatsApp da fazenda, com DDI e DDD. Aceita qualquer formato. */
  whatsapp: "5531994870018" as string | null,
  mensagemWhatsapp:
    "Olá! Vi o site da Fazenda Vista da Serra e gostaria de consultar datas para um evento.",

  /** Horário de atendimento. null esconde o bloco (a fazenda ainda não informou). */
  horario: null as Bloco<string[]> | null,

  /** Avaliação pública no Google. Atualize os números e a data quando mudar. */
  avaliacaoGoogle: { nota: "5,0", total: 64, consultadoEm: "dezembro de 2026" } as {
    nota: string;
    total: number;
    consultadoEm: string;
  } | null,

  /** Perfil do Instagram, sem @. null esconde o link. */
  instagram: "vistadaserraigarape" as string | null,

  endereco: {
    exemplo: false,
    linhas: ["Rua Rio Quebra-Anzol, 171", "Residencial Vista da Serra", "Igarapé, MG"],
    buscaMapa: "Rua Rio Quebra-Anzol, 171, Residencial Vista da Serra, Igarapé - MG",
  },

  espaco: {
    exemplo: false,
    texto: [
      "Mais que um lugar, uma experiência. A Fazenda Vista da Serra é um espaço de eventos com hospedagem em Igarapé, cercado de natureza e com vista para a Pedra Grande, referência do ecoturismo da cidade.",
      "A estrutura reúne salão de festas, área para cerimônia ao ar livre, piscina, área gourmet e lazer. A casa também recebe hóspedes, para quem quer chegar antes ou ficar depois da festa.",
    ],
    ambientes: [
      { nome: "Salão de festas", detalhe: "Envidraçado, com pista de dança" },
      { nome: "Cerimônia ao ar livre", detalhe: "No gramado, com a serra ao fundo" },
      { nome: "Piscina com deck e cascata", detalhe: "Com vista para a mata e as montanhas" },
      { nome: "Área gourmet", detalhe: "Churrasqueira, forno e fogão a lenha" },
      { nome: "Lazer", detalhe: "Campo society, sinuca e pebolim" },
      { nome: "Hospedagem", detalhe: "Casa com 5 quartos e 4 banheiros" },
    ],
  },

  eventos: {
    exemplo: false,
    itens: [
      "Casamentos",
      "Festas de 15 anos",
      "Aniversários e festas infantis",
      "Confraternizações e eventos de empresa",
      "Encontros da melhor idade",
      "Ensaios fotográficos",
    ],
  } as Bloco<string[]>,

  hero: {
    arquivo: "piscina-pedra-grande",
    alt: "Piscina com deck de madeira e guarda-sóis, com a serra e a Pedra Grande ao fundo",
    exemplo: false,
  },

  fotos: [
    { arquivo: "piscina-entardecer", alt: "Piscina iluminada ao entardecer, com a casa principal e palmeiras ao fundo", categoria: "ambientes", exemplo: false },
    { arquivo: "cerimonia-ao-ar-livre", alt: "Cerimônia ao ar livre: convidados sentados dos dois lados do corredor, com a serra ao fundo", categoria: "eventos", exemplo: false },
    { arquivo: "vista-aerea", alt: "Vista aérea da casa principal e da piscina, cercadas pela mata", categoria: "ambientes", exemplo: false },
    { arquivo: "decoracao-de-festa", alt: "Mesa do bolo com flores e luminárias de palha, montada para uma festa", categoria: "eventos", exemplo: false },
    { arquivo: "varanda-coberta", alt: "Varanda coberta com mesa comprida de madeira, bancos e cadeira suspensa", categoria: "ambientes", exemplo: false },
    { arquivo: "fogao-a-lenha", alt: "Área gourmet com churrasqueira, forno e fogão a lenha de tijolos, de frente para o gramado", categoria: "ambientes", exemplo: false },
    { arquivo: "piscina-deck", alt: "Piscina com deck de madeira e vista para a mata e as montanhas", categoria: "ambientes", exemplo: false },
    { arquivo: "mesa-posta", alt: "Mesa posta com pratos, guardanapos e arranjo de flores para um evento", categoria: "eventos", exemplo: false },
    { arquivo: "entrada", alt: "Portão de entrada com a placa da fazenda iluminada ao anoitecer", categoria: "ambientes", exemplo: false },
    { arquivo: "area-coberta", alt: "Área coberta ampla com mesas, aberta para o jardim", categoria: "ambientes", exemplo: false },
    { arquivo: "area-gourmet", alt: "Mesa redonda de madeira na área gourmet, ao lado da churrasqueira", categoria: "ambientes", exemplo: false },
    { arquivo: "sala", alt: "Sala com pé-direito alto e janelas de vidro do chão ao teto, com vista para a piscina", categoria: "ambientes", exemplo: false },
    { arquivo: "sinuca", alt: "Mesa de sinuca na área coberta", categoria: "ambientes", exemplo: false },
    { arquivo: "quarto", alt: "Quarto da hospedagem com camas e armário", categoria: "ambientes", exemplo: false },
    { arquivo: "caminho-jardim", alt: "Caminho de pedra entre o gramado, com a serra ao fundo", categoria: "ambientes", exemplo: false },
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
