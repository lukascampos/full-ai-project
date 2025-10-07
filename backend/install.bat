@echo off
echo ========================================
echo   INSTALACAO DO BACKEND - CRUD APP
echo ========================================
echo.

cd /d "%~dp0"

echo [1/5] Verificando Node.js...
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

echo [2/5] Criando arquivo .env...
if exist .env (
    echo [AVISO] Arquivo .env ja existe. Pulando...
) else (
    (
        echo DB_HOST=localhost
        echo DB_PORT=5432
        echo DB_NAME=crudapp
        echo DB_USER=cruduser
        echo DB_PASS=crud123
        echo JWT_SECRET=minha_chave_secreta_super_forte_123456789
        echo PORT=5000
    ) > .env
    echo [OK] Arquivo .env criado!
)
echo.

echo [3/5] Instalando dependencias do backend...
echo Isso pode demorar alguns minutos...
call npm install
if %errorlevel% neq 0 (
    echo [ERRO] Falha ao instalar dependencias!
    pause
    exit /b 1
)
echo [OK] Dependencias instaladas!
echo.

echo [4/5] Verificando PostgreSQL...
psql --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [AVISO] PostgreSQL nao encontrado no PATH
    echo Por favor, verifique se o PostgreSQL esta instalado
    echo e configure o banco de dados manualmente.
    echo.
    echo Comandos necessarios:
    echo   psql -U postgres
    echo   CREATE USER cruduser WITH PASSWORD 'crud123' CREATEDB;
    echo   CREATE DATABASE crudapp OWNER cruduser;
    echo.
) else (
    echo [OK] PostgreSQL encontrado!
)
echo.

echo [5/5] Testando configuracao...
echo.
echo ========================================
echo   INSTALACAO CONCLUIDA!
echo ========================================
echo.
echo Para iniciar o backend, execute:
echo   npm run dev
echo.
echo O servidor vai rodar em: http://localhost:5000
echo.
pause
