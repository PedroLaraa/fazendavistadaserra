import Head from "next/head";
import { site } from "@/content/site";

const URL_SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

interface Props {
  titulo: string;
  descricao: string;
  caminho: string;
  indexar?: boolean;
}

/** title, description, canonical e Open Graph únicos por página (EXT-05). */
export function Seo({ titulo, descricao, caminho, indexar = true }: Props) {
  const url = `${URL_SITE}${caminho}`;
  return (
    <Head>
      <title>{titulo}</title>
      <meta name="description" content={descricao} />
      {indexar ? <link rel="canonical" href={url} /> : <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={site.nome} />
      <meta property="og:title" content={titulo} />
      <meta property="og:description" content={descricao} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${URL_SITE}/og.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${site.nome}, espaço para eventos em ${site.cidade}`} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
