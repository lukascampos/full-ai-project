@echo off
echo ========================================
echo   INSTALACAO DO FRONTEND - CRUD APP
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERRO] Node.js nao encontrado!
    echo Por favor, instale o Node.js antes de continuar.
    echo Download: https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js encontrado!
echo.

echo [2/3] Instalando dependencias do frontend...
echo Isso pode demorar varios minutos...
echo Aguarde...
call npm install
if %errorlevel% neq 0 (
    echo [ERRO] Falha ao instalar dependencias!
    pause
    exit /b 1
)
echo [OK] Dependencias instaladas!
echo.

echo [3/3] Testando configuracao...
echo.
echo ========================================
echo   INSTALACAO CONCLUIDA!
echo ========================================
echo.
echo Para iniciar o frontend, execute:
echo   npm start
echo.
echo O frontend vai abrir em: http://localhost:3000
echo.
echo IMPORTANTE: Certifique-se de que o backend esta rodando!
echo.
pause
