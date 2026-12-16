# Licenças de fontes, imagens e código (IP-01, IP-03)

## Fontes

| Fonte | Autor | Licença | Uso comercial | Origem |
|---|---|---|---|---|
| Alegreya | Juan Pablo del Peral, Huerta Tipográfica | SIL Open Font License 1.1 | Sim | Google Fonts, baixada no build por `next/font` e servida pelo próprio site |
| Alegreya Sans | Juan Pablo del Peral, Huerta Tipográfica | SIL Open Font License 1.1 | Sim | Idem |

A OFL não exige atribuição na página.

## Imagens

| Arquivo | Origem | Licença |
|---|---|---|
| `fotos-originais/*.jpg` e `public/fotos/*` (16 fotos) | Publicadas pela Fazenda Vista da Serra no próprio perfil do Google (aba "Do proprietário"), baixadas em 16/12/2026 | Da fazenda. **Uso no site depende de autorização escrita da fazenda** (pendente). A foto `cerimonia-ao-ar-livre` mostra convidados de longe: a fazenda deve confirmar que tem autorização deles |
| `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `og.jpg` | Geradas por `scripts/gerar-icones.mjs` | Próprias do projeto. Provisórias até a fazenda enviar o logotipo |
| Ícones de interface (`components/Icones.tsx`) | Desenhados neste projeto | Próprios do projeto |

**Fotos:** guarde a autorização escrita da fazenda junto com o contrato. Fotos de avaliações
de clientes no Google (que não são da fazenda) não foram usadas. Se a fazenda souber o nome
do fotógrafo de alguma foto, registre aqui e dê o crédito se ele pedir.

## Dependências

Verificado com `npx license-checker-rseidelsohn --summary` em 16/12/2026.

- Código enviado ao navegador: Next.js, React e React DOM, todos **MIT**.
- Ferramentas de build e teste (não vão para o site): MIT, Apache-2.0, ISC, BSD, MPL-2.0, BlueOak, CC0, 0BSD.
- `@img/sharp-libvips-*` (**LGPL-3.0-or-later**): biblioteca usada só no computador de quem
  gera as fotos (`npm run fotos`). Não é distribuída com o site, por isso não obriga a abrir
  o código do site.
- `caniuse-lite` (**CC-BY-4.0**): base de dados usada só no build. Não vai para o site.

Nenhuma dependência GPL no código do site.
