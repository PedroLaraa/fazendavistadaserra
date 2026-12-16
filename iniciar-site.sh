#!/usr/bin/env bash
# Inicia o site da Fazenda Vista da Serra no macOS ou Linux.
# Uso: ./iniciar-site.sh   (no Mac, também dá para dar dois cliques em iniciar-site.command)
# Para parar o site, aperte Ctrl+C ou feche o terminal.
set -euo pipefail
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "O Node.js não está instalado. Baixe a versão LTS em https://nodejs.org e rode de novo."
  exit 1
fi
MAJOR=$(node -v | sed 's/^v//; s/\..*//')
if [ "$MAJOR" -lt 20 ]; then
  echo "Este site precisa do Node.js 20 ou mais novo. Você tem $(node -v)."
  exit 1
fi

[ -f .env.local ] || { echo "Criando .env.local a partir de .env.example..."; cp .env.example .env.local; }

if [ ! -d node_modules ]; then
  echo "Instalando as dependências. Na primeira vez leva 1 ou 2 minutos..."
  npm ci --no-audit --no-fund
fi

echo "Gerando o site..."
npm run build

URL="http://localhost:3000"
echo "Abrindo $URL no navegador. Para parar, aperte Ctrl+C."
( sleep 2; if command -v open >/dev/null; then open "$URL"; elif command -v xdg-open >/dev/null; then xdg-open "$URL"; fi ) >/dev/null 2>&1 &
npm start
