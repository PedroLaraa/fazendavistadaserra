@echo off
rem Inicia o site da Fazenda Vista da Serra no Windows.
rem Dê dois cliques neste arquivo. Para parar o site, feche esta janela.
chcp 65001 >nul
title Fazenda Vista da Serra - site local
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo O Node.js nao esta instalado.
  echo Baixe a versao LTS em https://nodejs.org e rode este arquivo de novo.
  echo.
  start "" https://nodejs.org
  pause
  exit /b 1
)

for /f "tokens=1 delims=v." %%a in ('node -v') do set NODE_MAJOR=%%a
if %NODE_MAJOR% LSS 20 (
  echo.
  echo Este site precisa do Node.js 20 ou mais novo. Voce tem a versao:
  node -v
  echo Atualize em https://nodejs.org e rode este arquivo de novo.
  pause
  exit /b 1
)

if not exist ".env.local" (
  echo Criando .env.local a partir de .env.example...
  copy /y ".env.example" ".env.local" >nul
)

if not exist "node_modules" (
  echo.
  echo Instalando as dependencias. Na primeira vez leva 1 ou 2 minutos...
  call npm ci --no-audit --no-fund
  if errorlevel 1 goto erro
)

echo.
echo Gerando o site...
call npm run build
if errorlevel 1 goto erro

echo.
echo Abrindo http://localhost:3000 no navegador.
echo Para parar o site, feche esta janela.
echo.
start "" /b cmd /c "timeout /t 2 /nobreak >nul & start "" http://localhost:3000"
call npm start
goto fim

:erro
echo.
echo Algo deu errado. Leia a mensagem acima ou envie um print dela.
pause
exit /b 1

:fim
pause
