# Relatório final: site da Fazenda Vista da Serra

Data: 16/12/2026. Versão do código: último commit da branch `main`.

## 1. Resumo

- Página única em Next.js 16 (exportação estática), com abertura, o espaço, eventos, galeria com filtro e visualizador, como chegar (mapa sob demanda e rotas) e contato, mais botão fixo de WhatsApp com mensagem pronta. Página de privacidade e termos e página 404.
- Sem banco, formulário, login, pagamento, cookies próprios ou rastreadores. CSP estrita sem `unsafe-inline`.
- Lighthouse mobile: 100 em Performance, Acessibilidade, Boas práticas e SEO nas 3 execuções finais. 32 testes unitários e 62 testes de ponta a ponta passam.
- **Conteúdo real (atualização de 16/12/2026):** 16 fotos publicadas pela própria fazenda no Google, WhatsApp, endereço, tipos de evento e textos escritos a partir do Google, Instagram e Airbnb da fazenda (seção 8).
- **Ficou de fora:** horário de atendimento, logotipo em alta, razão social, CNPJ e e-mail de privacidade. O comando `npm run build:producao` bloqueia a publicação até chegarem, junto com a autorização escrita das fotos, a revisão jurídica e o domínio com https.

## 2. Tabela de conformidade

Legenda de evidências: `e2e` = `tests/e2e/site.spec.ts` (rodado em 360, 768 e 1280px), `unit` = `tests/unit/`, `LH` = Lighthouse 13.8.0 em `lighthouse/final-mobile-*.report.json`.

### Design (DES)

| Código | Status | Evidência | Observação |
|---|---|---|---|
| DES-01 | Atendida | `styles/globals.css` | Sem gradientes. Cores sólidas da paleta |
| DES-02 | Atendida | `styles/globals.css` | Fundo claro neutro, destaque único (ocre) |
| DES-03 | Atendida | `styles/globals.css` | Sem `backdrop-filter`. Blocos com fundo sólido e borda de 1px |
| DES-04 | Atendida | `.whatsapp-fixo` | Única sombra do site: blur 8px, opacidade 12%, no botão fixo |
| DES-05 | Atendida | Revisão das telas | Nenhum eyebrow |
| DES-06 | Atendida | Revisão das telas | Sem tags "ao vivo" ou pontos pulsantes |
| DES-07 | Atendida | `.filtro`, `.exemplo` | Filtros com um único estilo neutro. A única cor de status é o aviso "Conteúdo de exemplo", que tem significado real |
| DES-08 | Não se aplica | — | Não há KPIs |
| DES-09 | Não se aplica | — | Não há variações numéricas |
| DES-10 | Atendida | `unit/conteudo.test.ts` (sem emoji no conteúdo) | Nenhum emoji na interface |
| DES-11 | Atendida | Revisão das telas | Sem ícone de brilho |
| DES-12 | Não se aplica | — | Sem gráficos |
| DES-13 | Não se aplica | — | Sem gráficos |
| DES-14 | Não se aplica | — | Sem gráficos. Os títulos de seção são específicos ("Eventos que a fazenda recebe", "Fotos da fazenda") |
| DES-15 | Não se aplica | — | Sem gráficos |
| DES-16 | Não se aplica | — | Sem conta de usuário |
| DES-17 | Atendida | Revisão das telas | Sem faixa colorida em cards |
| DES-18 | Atendida | `components/Cabecalho.tsx`, e2e "links internos" | Menu no topo com 5 itens, todos para seções reais |
| DES-19 | Atendida | e2e (links internos, galeria, menu, mapa), `unit/componentes.test.tsx` | Todo botão, filtro e link testado. Instagram e telefone só aparecem quando preenchidos |
| DES-20 | Atendida | Revisão das telas | Sem blocos de "insight" |
| DES-21 | Atendida | `styles/globals.css` (bloco `:root`) | Marca terra `#6e3b26`, destaque ocre `#e0a43a` só para a ação principal, 9 neutros, semânticas erro/aviso/sucesso |
| DES-22 | Atendida | `pages/_app.tsx`, `:root` | Alegreya (títulos) e Alegreya Sans (texto). 5 tamanhos. Corpo com 18px |
| DES-23 | Atendida | `:root`, `components/Icones.tsx` | Espaçamento em múltiplos de 8, raio único de 4px, ícones lineares de 1,5px |
| DES-24 | Atendida | `content/site.ts`, `components/Exemplo.tsx`, `scripts/verificar-conteudo.mjs` | Fotos e textos reais (fontes na seção 8). O que ainda é provisório (responsável e contato de privacidade) aparece com "Conteúdo de exemplo" e bloqueia o build de produção |
| DES-25 | Atendida | — | Sem modo escuro |
| DES-26 | Atendida | Seção 2.1 abaixo | Revisão tela por tela feita |

#### 2.1 Teste de "cara de IA" (DES-26)

| Tela | O que foi revisto | Resultado |
|---|---|---|
| Abertura | Foto, H1, frase, 2 botões | Mantido. A linha da serra abaixo da abertura é o único elemento gráfico da marca (nome "Vista da Serra"); ela marca a transição para o conteúdo e não tem texto |
| O espaço | Texto e lista de ambientes | Sem ícones decorativos nos ambientes |
| Eventos | Lista tipográfica com linhas | Sem chips ou ícones por tipo de evento |
| Fotos | Filtros, grade, "ver mais", visualizador | Todos funcionam. Contador "6 de 9 fotos" mantido porque informa quanto falta |
| Como chegar | Endereço, rotas, mapa sob demanda | O aviso sobre cookies do Google é necessário (LGPD-04) |
| Contato | Chamada final e horário | Mantido |
| Cabeçalho mobile | Removido o símbolo do logo abaixo de 416px para o nome caber em uma linha | Corrigido |
| Privacidade e 404 | Texto direto | Mantido |

### UX

| Código | Status | Evidência | Observação |
|---|---|---|---|
| UX-01 | Atendida | `LINKS_MENU`, `unit/componentes.test.tsx` | 5 itens no menu. Galeria mostra 6 fotos e esconde o resto atrás de "Ver mais fotos" |
| UX-02 | Atendida | `lib/telefone.ts`, `unit/telefone.test.ts` | Listas de 4 e 5 itens. Telefone exibido como (31) 99999-9999 |
| UX-03 | Atendida | `LINKS_MENU` | Menu na ordem da página; "Contato" no fim e o botão de WhatsApp em último |
| UX-04 | Atendida | Revisão das telas | Um botão ocre por seção. O botão fixo some enquanto outro botão de WhatsApp está na tela (`WhatsappFixo.tsx`) |
| UX-05 | Atendida | e2e "botão fixo ... 44px", CSS (`min-height: 44px/48px`) | Botão fixo na zona do polegar no celular |
| UX-06 | Atendida | `Cabecalho.tsx` | Logo no topo à esquerda leva ao início; menu "hambúrguer" padrão no celular |
| UX-07 | Não se aplica | — | Não há formulário |
| UX-08 | Atendida | `lib/telefone.ts`, `unit/telefone.test.ts` | O número do WhatsApp aceita qualquer formato e é normalizado |
| UX-09 | Atendida | Capturas de tela | Uma tarefa principal (consultar datas), bastante espaço em branco |
| UX-10 | Atendida | Revisão das telas | Sem formulário: o contato vai direto ao WhatsApp |
| UX-11 | Atendida | CSS | Espaçamento consistente em múltiplos de 8 |
| UX-12 | Atendida | `.botao-principal`, `.botao-secundario` | Todos os botões de WhatsApp têm a mesma aparência |
| UX-13 | Atendida | `.ambientes`, `.lista-eventos` | Itens ligados por linhas comuns |
| UX-14 | Atendida | CSS (transições de 120 a 160ms), `ComoChegar.tsx` | Estado "Carregando o mapa...", `prefers-reduced-motion` respeitado |
| UX-15 | Atendida | `Contato.tsx` | Seção final dedicada, com texto que explica o próximo passo |
| UX-16 | Atendida | `Contato.tsx` | "A conversa já começa com a mensagem pronta. É só enviar" |
| UX-17 | Não se aplica | — | Não há tarefa em várias etapas |
| UX-18 | Não se aplica | — | Não há meta ou etapas |
| UX-19 | Atendida | `pages/404.tsx`, e2e "404" | 404 útil com volta à página inicial e WhatsApp. Sem ações destrutivas nem formulários |
| UX-20 | Atendida | `Galeria.tsx`, `ComoChegar.tsx`, `unit/componentes.test.tsx` | Galeria: fundo neutro enquanto a foto carrega, estado vazio por categoria, texto alternativo se a foto falhar. Mapa: oculto, carregando, pronto e orientação se falhar |

### Performance (PERF)

| Código | Status | Evidência | Observação |
|---|---|---|---|
| PERF-01 | Atendida | `components/Foto.tsx`, `scripts/otimizar-fotos.mjs`, `unit/conteudo.test.ts` | AVIF e WebP em até 4 larguras, `srcset`, `width` e `height` |
| PERF-02 | Atendida | e2e "PERF-02" | Foto principal `fetchpriority="high"` e `eager`; as demais `lazy` |
| PERF-03 | Não se aplica | — | Sem busca |
| PERF-04 | Não se aplica | — | Sem ações no servidor |
| PERF-05 | Atendida | Build do Next.js | JavaScript dividido por página; nenhum script de terceiros |
| PERF-06 | Atendida | `next.config.ts` (`output: "export"`) | Todas as páginas geradas no build |
| PERF-07 | Não se aplica | — | Listas com menos de 15 itens |
| PERF-08 | Atendida | `pages/_app.tsx`, CSS gerado com `font-display:swap` | Fontes servidas pelo próprio site, 3 pesos |
| PERF-09 | Não se aplica | — | Sem chamadas de API |
| PERF-10 | Não se aplica | — | Sem IA |
| PERF-11 | Atendida | `package.json` | Só `next`, `react` e `react-dom` em produção |
| PERF-12 a PERF-16 | Não se aplica | — | Sem back-end nem banco |
| PERF-17 | Atendida | `ComoChegar.tsx` | Única dependência externa é o mapa (iframe sob demanda). Se ele falhar, a página continua e mostra os botões de rota |
| PERF-18 | Não se aplica | — | Sem tarefas lentas |
| PERF-19 | Não se aplica | — | Sem banco |
| PERF-20 | Atendida (local) | `curl` com `Accept-Encoding: br`: HTML de 18.421 para 3.532 bytes | Configurada no servidor local e no `.htaccess`. Vercel, Cloudflare e Netlify comprimem por padrão |
| PERF-21 | Atendida (local) | `curl -I /fotos/...`: `Cache-Control: public, max-age=31536000, immutable` | Fotos e JS/CSS têm hash no nome |
| PERF-22 | Parcial | README, seção Publicar | Todas as hospedagens recomendadas incluem CDN. Falta escolher a hospedagem |
| PERF-23 | Não se aplica | — | Sem banco |
| PERF-24 | Não se aplica | — | Site estático em CDN |
| PERF-25 | Não atendida | — | Monitorar usuários reais exige a hospedagem no ar. Proposta: ativar Vercel Speed Insights ou Cloudflare Web Analytics (ambos sem cookies) e atualizar a política |
| PERF-26 | Atendida | Seção 5 | Com as fotos reais: LCP 1,6s, CLS 0, TBT 40 a 60ms no mobile simulado |
| PERF-27 | Não se aplica | — | Sem back-end |
| PERF-28 | Atendida (emulado) | Seção 5 | Testado com celular emulado (CPU 4x mais lenta), 4G lento e 3G simulado. Não testado em aparelho físico |

### Segurança (SEG)

| Código | Status | Evidência | Observação |
|---|---|---|---|
| SEG-01 a SEG-07 | Não se aplica | — | Sem login, senha, sessão, admin, cookies ou recursos por usuário |
| SEG-08 | Não se aplica | — | Sem banco |
| SEG-09 | Não se aplica | — | Sem banco. e2e confirma que SQL na URL não é refletido |
| SEG-10 | Não se aplica | — | Sem formulários. O servidor local recusa métodos diferentes de GET/HEAD (e2e) |
| SEG-11 | Atendida | e2e "CSP bloqueia script injetado", "URL ... não é refletida", regra ESLint `react/no-danger` | Nenhum `innerHTML`/`dangerouslySetInnerHTML`. CSP sem `unsafe-inline`, verificada a cada build por `scripts/pos-build.mjs` |
| SEG-12 | Não se aplica | — | Sem upload |
| SEG-13 | Não se aplica | — | Sem pagamento |
| SEG-14 | Atendida | `.env.example` | Não existe chave secreta. A única variável é pública |
| SEG-15 | Atendida | `scripts/verificar-env.mjs`, `.gitignore` | Build falha se a variável faltar ou for inválida. `.env*` fora do git, exceto `.env.example` |
| SEG-16 | Atendida | Seção 3 | detect-secrets 1.5.0 no histórico completo e nos arquivos: nenhum segredo. Gitleaks não pôde ser baixado (rede bloqueada para o GitHub neste ambiente) |
| SEG-17 | Não se aplica | — | Nenhuma chave existe ou foi exposta |
| SEG-18 | Atendida | Build de produção estático | Sem servidor de aplicação e sem source maps. A 404 mostra mensagem genérica |
| SEG-19 | Parcial | `public/.htaccess`, `config/cabecalhos.mjs` (HSTS) | Redirecionamento e HSTS configurados; não testados em domínio real. Vercel, Cloudflare e Netlify forçam HTTPS por padrão |
| SEG-20 | Atendida | `curl` com `Origin` externo: nenhum cabeçalho `Access-Control-*` | Sem API; nenhum CORS liberado |
| SEG-21 | Atendida (local) | e2e "cabeçalhos de segurança" | CSP, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options e `frame-ancestors 'none'`. HSTS só vale em HTTPS (no ar). Arquivos de Vercel, Netlify/Cloudflare e Apache gerados da mesma fonte; não testados nas hospedagens |
| SEG-22 | Não se aplica | — | Sem login, formulário ou endpoint. A proteção contra excesso de tráfego fica com a CDN da hospedagem |
| SEG-23 | Parcial | — | Sem login nem admin para monitorar. Falta ativar na hospedagem o alerta de pico de tráfego e erros |
| SEG-24 | Atendida | `npm audit`: 0 vulnerabilidades; `package-lock.json`; versões exatas | — |
| SEG-25 | Atendida (local) | e2e "arquivos sensíveis", "sem source maps" | `.env`, `.git`, `.htaccess`, `../` e listagem de pasta respondem 404 |
| SEG-26 | Atendida | Seção 3 | Revisão regra por regra feita |
| SEG-27 | Atendida | Seção 3 | Testes aplicáveis feitos; os demais não têm superfície |

### LGPD, consumidor, direitos autorais e acessibilidade

| Código | Status | Evidência | Observação |
|---|---|---|---|
| LGPD-01 | Atendida (modelo) | `pages/privacidade.tsx`, link no rodapé, e2e "LGPD-01" | Não há cadastro. **Precisa de revisão jurídica** |
| LGPD-02 | Não se aplica | — | Sem cadastro |
| LGPD-03 | Não se aplica | e2e "nenhum cookie" | O site não grava cookies. O único cookie de terceiro (mapa do Google) só existe se o visitante tocar em "Mostrar mapa", com aviso ao lado do botão. Por isso não há banner |
| LGPD-04 | Atendida | e2e "mapa do Google só carrega depois do clique", `unit/componentes.test.tsx` | Nenhuma requisição ao Google antes do clique |
| LGPD-05 | Não se aplica | — | Sem marketing |
| LGPD-06 | Não se aplica | — | Sem e-mail |
| LGPD-07 | Não se aplica | — | Sem campos. Ver mapa de dados (seção 4) |
| LGPD-08 | Parcial | `pages/privacidade.tsx` | O site não guarda dados. Prazo dos registros da hospedagem (sugerido: 6 meses) e das conversas no WhatsApp a confirmar com a fazenda |
| LGPD-09 | Parcial | `pages/privacidade.tsx` | Direitos descritos; o canal depende do contato de privacidade, ainda não informado |
| LGPD-10 | Parcial | `content/site.ts` (`contatoPrivacidade`) | Campo pronto, marcado como exemplo. Falta o e-mail real |
| LGPD-11 | Atendida | `docs/INCIDENTES.md` | Plano, modelo de comunicado e prazo de 3 dias úteis. Faltam os nomes dos responsáveis |
| LGPD-12 | Não se aplica | — | Sem coleta |
| LGPD-13 | Atendida | `pages/privacidade.tsx` | Informa que hospedagem, Meta e Google podem guardar dados fora do Brasil |
| CDC-01 a CDC-05 | Não se aplica | — | Sem venda ou assinatura no site. Os dados da empresa estão previstos na política |
| CDC-06 | Atendida | Revisão das telas | Sem cronômetro ou escassez |
| CDC-07 | Atendida | Revisão das telas | Sem depoimentos. Só entram depoimentos reais e autorizados |
| IP-01 | Parcial | `LICENSES.md`, `content/legal.ts` (`fotosAutorizadasPorEscrito`) | Fontes OFL. Fotos publicadas pela própria fazenda no Google, usadas a pedido do desenvolvedor contratado por ela. Falta a autorização escrita da fazenda (e de convidados que aparecem em 1 foto); o build de produção bloqueia até isso |
| IP-02 | Atendida | — | Nenhum logo de parceiro |
| IP-03 | Atendida | `LICENSES.md` | Código do site só com MIT. LGPL e CC-BY apenas em ferramentas de build, que não vão para o site |
| A11Y-01 | Atendida | Contrastes medidos: corpo 15,8:1, texto sobre terra 8,7:1, botão principal 7,4:1, aviso 5,7:1, bordas de botão 3,4:1 ou mais; axe sem violações | — |
| A11Y-02 | Atendida | `unit/conteudo.test.ts`, axe | Toda foto tem alt; ícones e linha da serra com `aria-hidden` |
| A11Y-03 | Atendida | e2e "pular para o conteúdo", "galeria ... teclado", `unit` "Esc" | Foco visível, Esc fecha menu e visualizador, o foco volta ao botão de origem |
| A11Y-04 | Atendida | e2e "lang pt-BR", axe | HTML semântico, `lang="pt-BR"`, regiões rotuladas. Sem formulários |
| A11Y-05 | Atendida | CSS | Estados não dependem só de cor (filtro ativo muda fundo e `aria-pressed`). `prefers-reduced-motion` respeitado |

### Itens extras (EXT)

| Código | Status | Evidência | Observação |
|---|---|---|---|
| EXT-01 | Atendida | `npm run check` (lint, tipos, 32 testes), `npm run test:e2e` (62 testes) | Não há cadastro, login ou pagamento; os fluxos críticos são WhatsApp, galeria, mapa e 404 |
| EXT-02 | Atendida | README, "Backup e restauração"; teste de restauração: clone novo, `npm ci`, `npm run check` e `npm run build` funcionaram | Sem banco. O backup é o repositório git |
| EXT-03 | Parcial | README, "Variáveis de ambiente" | Estrutura pronta. Falta criar prévia e produção na hospedagem |
| EXT-04 | Atendida | e2e "sem rolagem horizontal" em 360, 768 e 1280px; capturas de tela | Feito primeiro para celular |
| EXT-05 | Atendida | `components/Seo.tsx`, e2e (H1 único, 404 com status 404, sitemap, robots) | Open Graph com `og.jpg`. A URL definitiva depende do domínio |
| EXT-06 | Atendida | Textos, `lib/telefone.ts`, data dd/mm/aaaa na política, `America/Sao_Paulo` no sitemap | Sem moeda, CPF, CNPJ ou CEP no site |
| EXT-07 | Não se aplica | — | O site não envia e-mail |
| EXT-08 | Parcial | — | Sem servidor próprio. Rastrear erros do navegador exigiria um serviço de terceiro (ex.: Sentry) com aviso na política. Proposta: decidir depois de escolher a hospedagem |
| EXT-09 | Atendida | `ComoChegar.tsx`, `lib/whatsapp.ts` | Mapa com rotas como alternativa. WhatsApp é um link simples |
| EXT-10 | Não se aplica | — | Sem IA |
| EXT-11 | Atendida | `README.md`, `.env.example`, `LICENSES.md` | — |
| EXT-12 | Atendida | `git log`, `.gitignore`, varredura de segredos | Commits pequenos e descritivos |

## 3. Relatório de falhas de segurança (SEG-26 e SEG-27)

Testes automatizados em `tests/e2e/site.spec.ts`, rodados contra o build de produção servido com os cabeçalhos de produção, em 3 larguras de tela.

| Teste | O que tentei | Resultado | Evidência | Severidade | Correção |
|---|---|---|---|---|---|
| XSS por script injetado | Inserir `<script>` com código na página aberta | Passou: o script não executou e o navegador registrou violação de CSP | e2e "CSP bloqueia script injetado" | — | — |
| XSS e SQL pela URL | `/<script>alert(1)</script>/`, `?q=<script>...`, `?id=1' OR '1'='1` | Passou: nada é refletido (site estático) | e2e "URL com script ou SQL" | — | — |
| Scripts embutidos no build | Varrer todo HTML gerado | Falhou na 1ª versão: o Turbopack embute um script, o que exigiria `unsafe-inline` | `scripts/pos-build.mjs` | Média | Build passou a usar webpack (`next build --webpack`), que não embute scripts. O pós-build agora falha se isso voltar. Status: corrigida |
| Arquivos sensíveis | `/.env`, `/.env.local`, `/.git/config`, `/.htaccess`, `/../package.json`, `/%2e%2e/package.json`, `/_next/` | Passou: 404 ou 400, sem conteúdo | e2e "arquivos sensíveis" | — | — |
| Source maps | Baixar `.map` de cada script | Passou: 404, sem `sourceMappingURL` | e2e "sem source maps" | — | — |
| Clickjacking | Conferir `X-Frame-Options` e `frame-ancestors` | Passou: `DENY` e `'none'` | e2e "cabeçalhos" | — | — |
| CORS | Requisição com `Origin` de outro site | Passou: nenhum `Access-Control-Allow-Origin` | `curl` | — | — |
| Métodos | POST na página | Passou: 405 | e2e "métodos" | — | — |
| Segredos no git | detect-secrets no histórico e nos arquivos | Passou: nenhum achado (as únicas strings de alta entropia são hashes de integridade do `package-lock.json`) | Comando na seção 2 | — | — |
| Dependências | `npm audit` | Passou: 0 vulnerabilidades | — | — | — |
| Rastreador antes de consentimento | Contar requisições ao Google e cookies ao abrir a página | Passou: zero | e2e "LGPD-04", "nenhum cookie" | — | — |
| Mensagem do WhatsApp alterando o número | Mensagem com `&phone=...#` | Passou: tudo vai codificado no parâmetro `text` | `unit/whatsapp.test.ts` | — | — |
| Rotas de admin, ID de outro usuário, CSRF, força bruta no login, upload, alterar preço | — | Não testado: não existem (sem login, admin, formulário, upload ou pagamento) | — | — | — |
| Cabeçalhos e HTTPS na hospedagem real | — | Não testado: o site ainda não foi publicado | — | — | Conferir com os comandos do README depois de publicar |

Falhas críticas ou altas em aberto: nenhuma. **Não declaro o site "seguro" na hospedagem real**: os cabeçalhos foram testados só no servidor local.

## 4. Mapa de dados pessoais

O site não coleta dados por conta própria. Os tratamentos que existem acontecem na hospedagem ou em serviços de terceiros que o visitante escolhe usar.

| Campo | Finalidade | Base legal (sugerida, revisar com advogado) | Prazo de guarda | Onde fica |
|---|---|---|---|---|
| IP, navegador, página, data e hora (registro de acesso) | Manter o site no ar e investigar ataques | Legítimo interesse (art. 7º, IX) | Prazo da hospedagem, sugerido até 6 meses | Servidor da hospedagem (a definir; pode ser fora do Brasil) |
| Número, nome de perfil e mensagens do WhatsApp | Responder sobre datas e orçamento | Procedimentos preliminares de contrato a pedido do titular (art. 7º, V) | Durante o atendimento e o evento, depois o exigido por lei | WhatsApp (Meta) e aparelho da fazenda |
| IP e cookies do Google (só se o visitante tocar em "Mostrar mapa") | Exibir o mapa | Consentimento (art. 7º, I), dado pelo clique | Conforme a política do Google | Google (fora do Brasil) |

## 5. Medições de performance

Ferramenta: Lighthouse 13.8.0, perfil mobile padrão (celular emulado, CPU 4x mais lenta, rede 4G lenta simulada: RTT 150ms, 1,6 Mbps), Google Chrome 158, contra o build de produção no servidor local com Brotli.

| Medição | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT | Peso |
|---|---|---|---|---|---|---|---|---|
| Antes (1ª versão completa), 3 execuções | 100, 98, 100 | 100 | 100 | 100 | 0,9s | 0 | 60, 160, 50ms | 201 KiB |
| Depois (versão final), 3 execuções | 100, 100, 100 | 100 | 100 | 100 | 0,9s | 0 | 50, 40, 70ms | 201 KiB |
| Desktop (antes) | 100 | 100 | 100 | 100 | 0,2s | 0 | — | — |
| Página de privacidade, mobile | 100 | 100 | 100 | 100 | 0,7s | 0 | — | — |

As metas já estavam atendidas na primeira medição, então não fiz otimização extra (PERF-26: medir antes). O Lighthouse sugeriu economizar 28 KiB de JS não usado e 11 KiB de JS legado (do próprio Next.js); o ganho não justifica a mudança. INP não é medido em laboratório; o TBT abaixo de 200ms indica boa resposta.

Rede lenta (Playwright com Chrome, 360px, CPU 4x mais lenta):

| Rede | FCP | LCP | Carga completa |
|---|---|---|---|
| 4G lento (1,6 Mbps, RTT 150ms) | 0,7s | 0,7s | 1,4s |
| 3G simulado (400 kbps, RTT 400ms) | 1,6s | 2,4s | 5,5s |

**Com as fotos reais da fazenda** (16/12/2026, mesma ferramenta e perfil, 3 execuções em `lighthouse/fotos-reais-mobile-*.json`):

| Medição | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT | Peso |
|---|---|---|---|---|---|---|---|---|
| Fotos reais, 3 execuções | 100, 100, 100 | 100 | 100 | 100 | 1,6s | 0 | 40, 40, 60ms | 335 KiB |

| Rede (fotos reais, 360px, tela 3x, CPU 4x mais lenta) | FCP | LCP | Carga completa |
|---|---|---|---|
| 4G lento | 0,7s | 1,6s | 1,7s |
| 3G simulado | 1,5s | 7,9s | 9,2s |

No 3G simulado o LCP passa da meta de 2,5s: num celular de tela 3x o navegador baixa a foto da abertura de 1080px (68 KB em AVIF) junto com fontes e scripts. A meta do PERF-26 é medida no perfil do Lighthouse (4G lento), onde fica em 1,6s. Se o público usar muito 3G, a melhoria seria uma versão menor e mais comprimida só da foto da abertura.

## 6. Suposições

1. **Stack:** Next.js com exportação estática e Pages Router. Motivo: gera arquivos que rodam em qualquer hospedagem (a proposta prevê a hospedagem da fazenda) e, ao contrário do App Router, não embute scripts no HTML, o que permite CSP sem `unsafe-inline`. O build usa webpack pelo mesmo motivo.
2. **Hospedagem:** não definida. Deixei configuração pronta para Vercel (recomendada), Cloudflare Pages, Netlify e Apache.
3. **Sem formulário:** o contato é só pelo WhatsApp, como na proposta. Isso elimina coleta de dados, banner de cookies e várias regras de segurança.
4. **WhatsApp sem número:** enquanto o número não vier, o botão abre o WhatsApp para o visitante escolher o contato, para não mandar mensagem a um número errado.
5. **Mapa:** carregado só a pedido, para não gravar cookies do Google sem consentimento. Os botões de rota (Google Maps e Waze) funcionam sem isso.
6. **Instagram:** sem login, o Instagram mostra só 12 miniaturas (360 a 512px, a maioria capas de vídeo com texto por cima) e pede cadastro para ver mais. Usei o perfil só para dados (bio, destaques e legendas). As fotos vieram do Google, em resolução maior.
7. **Fotos escolhidas:** só as da aba "Do proprietário" do Google. Deixei de fora artes com texto, fotos de convidados em close (inclusive de festas de 15 anos, que podem ter menores) e fotos de artistas. A foto da cerimônia mostra convidados de costas ou de lado, de longe.
8. **Horário:** o Google mostra "Aberto 24 horas", que não é horário de atendimento. Escondi o bloco até a fazenda informar.
9. **Hospedagem:** "5 quartos e 4 banheiros" veio do anúncio da fazenda no Airbnb. Confirme com a fazenda.
10. **Cores e tipografia:** "tons terrosos" virou terra de barro mineiro (`#6e3b26`) com ocre de ipê para a ação principal, Alegreya e Alegreya Sans (família da Huerta Tipográfica, de origem latino-americana).
11. **Logo:** a fazenda tem logotipo (aparece na marca d'água das fotos), mas não há arquivo em alta. Mantive o símbolo provisório de serra até a fazenda enviar o logotipo.
12. **Autor dos commits:** registrei como "Pedro Alves Lara" com e-mail genérico (`noreply@example.com`). Ajuste com `git config` se preferir outro.

## 7. O que você precisa fazer

1. **Conteúdo da fazenda:** autorização escrita para usar as fotos no site (depois, mude `fotosAutorizadasPorEscrito` para `true` em `content/legal.ts`), horário de atendimento, logotipo em alta, razão social, CNPJ e e-mail de privacidade. Peça também para a fazenda revisar os textos e confirmar os itens da seção 8.
2. **Revisão jurídica** da página de privacidade e termos antes de publicar. Depois, mude `revisadoPorAdvogado` para `true` em `content/legal.ts`.
3. **Hospedagem e domínio:** escolher a hospedagem, registrar o domínio e definir `NEXT_PUBLIC_SITE_URL` com `https://` na produção e na prévia.
4. **DNS:** só apontar o domínio para a hospedagem (registro A ou CNAME indicado no painel). Não há e-mail enviado pelo site, então SPF, DKIM e DMARC não são necessários para o site. Se a fazenda tiver e-mail no domínio, configure os três no provedor de e-mail.
5. **Depois de publicar:** conferir os cabeçalhos e a 404 com os comandos do README, rodar o Lighthouse no endereço real e ativar o monitoramento de usuários reais sem cookies (PERF-25) e os alertas de tráfego da hospedagem (SEG-23).
6. **Chaves:** nenhuma precisa ser trocada. O projeto não usa chave secreta.
7. **Teste de invasão:** não é necessário enquanto não houver pagamento, login ou formulário.
8. **Contas:** ative verificação em dois fatores na hospedagem, no Registro.br e no e-mail ligado a eles (`docs/INCIDENTES.md`).

## 8. Fontes do conteúdo (consultadas em 16/12/2026)

| Dado no site | Fonte | Confirmar com a fazenda? |
|---|---|---|
| WhatsApp (31) 99487-0018 | Painel do Google (telefone) e legenda de post do Instagram da fazenda | Sim, se é o número do atendimento |
| Rua Rio Quebra-Anzol, 171, Residencial Vista da Serra, Igarapé, MG | Google e legendas do Instagram da fazenda | Não |
| "Mais que um lugar, uma experiência", "espaço de eventos com hospedagem" | Bio do Instagram | Não |
| Vista para a Pedra Grande, referência do ecoturismo da cidade | Anúncio da fazenda no Airbnb | Não |
| Salão de festas, piscina, cascata, campo society | Vídeo de @igarape_online_noticias sobre a fazenda; fotos do Google | Sim (cascata e campo society não aparecem nas fotos) |
| Salão envidraçado com pista de dança, cerimônia no gramado, área gourmet com fogão a lenha, sinuca e pebolim | Fotos publicadas pela fazenda no Google | Não |
| Casa com 5 quartos e 4 banheiros | Anúncio no Airbnb | Sim |
| Casamentos, 15 anos, infantil, melhor idade, ensaios, eventos | Destaques do Instagram | Não |
| Aniversários e confraternizações | Arte "Últimas datas para 2026" publicada pela fazenda | Não |
| Eventos de empresa | Avaliação que cita evento patrocinado pela Prefeitura, publicada pela fazenda | Sim |
| Nota 5,0 em 64 avaliações | Google | Atualizar de tempos em tempos |
| 16 fotos | Google, aba "Do proprietário" (publicadas pela fazenda) | Autorização escrita |
