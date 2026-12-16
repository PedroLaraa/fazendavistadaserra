# Fazenda Vista da Serra: site

Página única de apresentação do espaço de eventos Fazenda Vista da Serra (Igarapé, MG),
com galeria de fotos, mapa e botão de WhatsApp com mensagem pronta.

Feito em Next.js (Pages Router) com exportação estática: o build gera HTML, CSS e JS puros
na pasta `out/`, que funcionam em qualquer hospedagem. Não há banco de dados, formulário,
login nem chave secreta.

## Rodar no seu computador

Requisitos: Node.js 20.9 ou mais novo (testado com 22) e npm.

**Jeito rápido:** dê dois cliques em `iniciar-site.bat` (Windows) ou `iniciar-site.command`
(Mac), ou rode `./iniciar-site.sh` (Linux). O script confere o Node.js, instala as
dependências na primeira vez, gera o site e abre http://localhost:3000 no navegador.

Passo a passo manual:

```bash
npm ci                          # instala as dependências exatas do package-lock.json
cp .env.example .env.local      # variáveis de ambiente (veja abaixo)
npm run dev                     # modo de desenvolvimento em http://localhost:3000
```

Para ver o site como vai ficar no ar (com os cabeçalhos de segurança e compressão):

```bash
npm run build                   # gera out/
npm start                       # serve out/ em http://localhost:3000
```

## Variáveis de ambiente

| Variável | Para que serve | Exemplo |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Endereço público do site, sem barra no final. Usado no sitemap, robots.txt, link canônico e Open Graph | `https://www.seudominio.com.br` |

É a única variável, e ela é pública (vai no HTML). O build para com uma mensagem clara se ela
faltar ou estiver errada (`scripts/verificar-env.mjs`).

Ambientes (EXT-03): use `.env.local` no seu computador com `http://localhost:3000`; na
hospedagem, defina a variável separadamente para a prévia (homologação, com o endereço de
prévia) e para a produção (com o domínio final).

## Trocar o conteúdo

Todo texto editável está em `content/site.ts`. Cada bloco provisório tem `exemplo: true`,
que mostra o aviso "Conteúdo de exemplo" na página. Ao receber o dado real, troque o texto
e mude para `exemplo: false`.

- **WhatsApp:** preencha `whatsapp` com DDI e DDD, por exemplo `"5531999999999"`. Aceita
  também `"(31) 99999-9999"`. Enquanto estiver `null`, o botão abre o WhatsApp para o
  visitante escolher o contato (não manda a mensagem a ninguém por engano).
- **Endereço e mapa:** troque `endereco.linhas` e `endereco.buscaMapa` (endereço completo
  ou coordenadas, por exemplo `"-20.07, -44.30"`).
- **Textos legais:** `pages/privacidade.tsx` e `content/legal.ts`. Depois da revisão
  jurídica, mude `revisadoPorAdvogado` para `true` e atualize versão e data.

### Trocar as fotos

1. Apague de `fotos-originais/` as fotos que vão sair.
2. Coloque as fotos novas (JPG, PNG ou WebP, de preferência com 1800px ou mais de largura).
3. Rode `npm run fotos`. O script gera AVIF e WebP em 4 larguras, remove os metadados
   (inclusive localização GPS) e grava `content/fotos.gerado.json`.
4. Em `content/site.ts`, liste cada foto em `fotos` com o nome do arquivo (sem extensão,
   em minúsculas e com hífens), um texto alternativo que descreva a foto e a categoria
   (`ambientes` ou `eventos`). Troque também `hero`.
5. Rode `npm test`: ele confere se toda foto citada existe.

## Publicar

Antes de publicar em produção, rode:

```bash
npm run build:producao
```

Ele recusa o build enquanto houver conteúdo de exemplo, WhatsApp vazio, texto legal sem
revisão ou endereço sem `https://`. Para uma prévia de homologação, use `npm run build`.

Os cabeçalhos de segurança (CSP, HSTS etc.) são definidos em `config/cabecalhos.mjs` e
gerados para cada hospedagem por `npm run headers` (roda sozinho antes do build):

| Hospedagem | Como publicar | Arquivo de cabeçalhos |
|---|---|---|
| **Vercel** (recomendada) | Importe o repositório, defina `NEXT_PUBLIC_SITE_URL` em Settings > Environment Variables | `vercel.json` |
| **Cloudflare Pages** ou **Netlify** | Comando de build `npm run build`, pasta de saída `out` | `public/_headers` (vai junto em `out/`) |
| **Hospedagem compartilhada com Apache** (Hostinger, Locaweb, KingHost...) | Rode `npm run build:producao` e envie o conteúdo de `out/` por FTP para a pasta pública (`public_html`). Ative o SSL gratuito no painel | `public/.htaccess` (vai junto em `out/`) |

Todas incluem HTTPS e CDN. Depois de publicar, confira:

```bash
curl -sI https://www.seudominio.com.br | grep -iE "content-security|strict-transport|x-frame"
curl -s -o /dev/null -w "%{http_code}\n" https://www.seudominio.com.br/nao-existe/   # deve dar 404
```

## Testes e verificações

```bash
npm run check          # lint + tipos + testes unitários (Vitest)
npm run build
npx playwright install chromium   # só na primeira vez, se não tiver o Google Chrome
npm run test:e2e       # testes de ponta a ponta em 360, 768 e 1280px (Playwright + axe)
```

Os testes de ponta a ponta usam o Google Chrome instalado (`channel: "chrome"`). Sem ele,
troque `channel` por nada em `playwright.config.ts` depois de rodar `npx playwright install chromium`.

Medição de desempenho (com o servidor de `npm start` rodando):

```bash
npx lighthouse http://localhost:3000/ --view
```

## Backup e restauração (EXT-02)

Não há banco de dados. O backup do site é o repositório git: todo o código, os textos e as
fotos originais (`fotos-originais/`) estão versionados.

- **Fazer backup:** `git push` para um repositório remoto privado (GitHub, GitLab) depois de
  cada mudança. Guarde também as fotos originais em alta resolução em outro lugar.
- **Restaurar:** `git clone <repositório>`, `npm ci`, `cp .env.example .env.local` (ajuste o
  endereço), `npm run build:producao` e publique de novo como na seção "Publicar".
- **Voltar uma versão:** na Vercel, Cloudflare e Netlify, use "Promote/Rollback" no painel de
  deploys. Na hospedagem com FTP, faça checkout do commit anterior e envie `out/` de novo.

## Estrutura

```
components/       seções da página e componentes
content/          textos (site.ts), versão dos textos legais e manifesto das fotos
config/           cabeçalhos HTTP (fonte única)
docs/             plano de resposta a incidentes (LGPD)
fotos-originais/  fotos de origem (entrada de npm run fotos)
lib/              funções de telefone, WhatsApp, mapa e fotos
pages/            página inicial, privacidade e 404
public/           arquivos estáticos (fotos otimizadas, ícones, cabeçalhos por hospedagem)
scripts/          build, fotos, cabeçalhos, servidor local
tests/            testes unitários (unit) e de ponta a ponta (e2e)
```

Licenças das fontes, imagens e dependências: [LICENSES.md](LICENSES.md).
Relatório de conformidade: [RELATORIO.md](RELATORIO.md).
