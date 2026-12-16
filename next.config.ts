import type { NextConfig } from "next";

// Site 100% estático (SSG): o build gera HTML, CSS e JS puros em out/,
// que rodam em qualquer hospedagem. Os cabeçalhos de segurança ficam nos
// arquivos de configuração de cada hospedagem (vercel.json, _headers,
// .htaccess), gerados por scripts/gerar-headers.mjs.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: { unoptimized: true },
};

export default nextConfig;
