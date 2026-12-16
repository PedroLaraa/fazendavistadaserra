// Fonte única dos cabeçalhos HTTP (SEG-19, SEG-21, PERF-21).
// `npm run headers` gera a partir daqui os arquivos de cada hospedagem:
//   vercel.json        Vercel
//   public/_headers    Netlify e Cloudflare Pages
//   public/.htaccess   Apache (hospedagens compartilhadas como Hostinger, Locaweb, KingHost)
// O servidor local (npm start) também lê este arquivo.

export const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  // Único conteúdo de terceiros: o mapa do Google, carregado só a pedido do visitante.
  "frame-src https://www.google.com https://maps.google.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

export const SEGURANCA = {
  "Content-Security-Policy": CSP,
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  "Cross-Origin-Opener-Policy": "same-origin",
};

export const CACHE_IMUTAVEL = "public, max-age=31536000, immutable";
export const CACHE_HTML = "public, max-age=0, must-revalidate";

/** Caminhos com hash no nome do arquivo: podem ficar 1 ano no cache. */
export const CAMINHOS_IMUTAVEIS = ["/_next/static/", "/fotos/"];
