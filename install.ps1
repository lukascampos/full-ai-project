# ========================================
#   INSTALACAO COMPLETA - CRUD APP
#   Script PowerShell Automatico
# ========================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   INSTALACAO AUTOMATICA - CRUD APP" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Função para verificar se comando existe
function Test-Command {
    param($Command)
    $null = Get-Command $Command -ErrorAction SilentlyContinue
    return $?
}

# 1. Verificar Node.js
Write-Host "[1/6] Verificando Node.js..." -ForegroundColor Yellow
if (Test-Command "node") {
    $nodeVersion = node --version
    Write-Host "[OK] Node.js instalado: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "[ERRO] Node.js nao encontrado!" -ForegroundColor Red
    Write-Host "Por favor, instale o Node.js de: https://nodejs.org/" -ForegroundColor Red
    Write-Host "Pressione qualquer tecla para sair..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}
Write-Host ""

# 2. Verificar PostgreSQL
Write-Host "[2/6] Verificando PostgreSQL..." -ForegroundColor Yellow
if (Test-Command "psql") {
    $pgVersion = psql --version
    Write-Host "[OK] PostgreSQL instalado: $pgVersion" -ForegroundColor Green
} else {
    Write-Host "[AVISO] PostgreSQL nao encontrado no PATH" -ForegroundColor Yellow
    Write-Host "Verifique se o PostgreSQL esta instalado." -ForegroundColor Yellow
    Write-Host "Download: https://www.postgresql.org/download/windows/" -ForegroundColor Yellow
}
Write-Host ""

# 3. Instalar Backend
Write-Host "[3/6] Instalando dependencias do Backend..." -ForegroundColor Yellow
Set-Location -Path "backend"

if (Test-Path ".env") {
    Write-Host "[INFO] Arquivo .env ja existe" -ForegroundColor Cyan
} else {
    Write-Host "[INFO] Criando arquivo .env..." -ForegroundColor Cyan
    @"
DB_HOST=localhost
DB_PORT=5432
DB_NAME=crudapp
DB_USER=cruduser
DB_PASS=crud123
JWT_SECRET=minha_chave_secreta_super_forte_123456789
PORT=5000
"@ | Out-File -FilePath ".env" -Encoding UTF8
    Write-Host "[OK] Arquivo .env criado!" -ForegroundColor Green
}

Write-Host "[INFO] Executando npm install (pode demorar)..." -ForegroundColor Cyan
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERRO] Falha ao instalar dependencias do backend" -ForegroundColor Red
    exit 1
}
Write-Host "[OK] Backend configurado!" -ForegroundColor Green
Set-Location -Path ".."
Write-Host ""

# 4. Instalar Frontend
Write-Host "[4/6] Instalando dependencias do Frontend..." -ForegroundColor Yellow
Set-Location -Path "frontend"

Write-Host "[INFO] Executando npm install (pode demorar varios minutos)..." -ForegroundColor Cyan
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERRO] Falha ao instalar dependencias do frontend" -ForegroundColor Red
    exit 1
}
Write-Host "[OK] Frontend configurado!" -ForegroundColor Green
Set-Location -Path ".."
Write-Host ""

# 5. Verificar Banco de Dados
Write-Host "[5/6] Verificando Banco de Dados..." -ForegroundColor Yellow
Write-Host "[INFO] Tentando conectar ao PostgreSQL..." -ForegroundColor Cyan

$dbExists = $false
try {
    $result = psql -U cruduser -d crudapp -c "SELECT 1;" 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Banco de dados 'crudapp' encontrado!" -ForegroundColor Green
        $dbExists = $true
    }
} catch {
    Write-Host "[INFO] Banco de dados nao encontrado ou nao acessivel" -ForegroundColor Yellow
}

if (-not $dbExists) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Yellow
    Write-Host "  CONFIGURACAO DO BANCO NECESSARIA" -ForegroundColor Yellow
    Write-Host "========================================" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Execute os seguintes comandos manualmente:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. Abra PowerShell como Administrador" -ForegroundColor White
    Write-Host "2. Execute: psql -U postgres" -ForegroundColor White
    Write-Host "3. Digite a senha do PostgreSQL" -ForegroundColor White
    Write-Host "4. Execute os comandos:" -ForegroundColor White
    Write-Host ""
    Write-Host "   CREATE USER cruduser WITH PASSWORD 'crud123' CREATEDB;" -ForegroundColor Magenta
    Write-Host "   CREATE DATABASE crudapp OWNER cruduser;" -ForegroundColor Magenta
    Write-Host "   GRANT ALL PRIVILEGES ON DATABASE crudapp TO cruduser;" -ForegroundColor Magenta
    Write-Host "   \q" -ForegroundColor Magenta
    Write-Host ""
    Write-Host "OU use o script SQL:" -ForegroundColor White
    Write-Host "   psql -U postgres -f setup_database.sql" -ForegroundColor Magenta
    Write-Host ""
}
Write-Host ""

# 6. Resumo Final
Write-Host "[6/6] Gerando resumo..." -ForegroundColor Yellow
Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   INSTALACAO CONCLUIDA!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Componentes instalados:" -ForegroundColor Cyan
Write-Host "  - Node.js: $(node --version)" -ForegroundColor White
Write-Host "  - npm: v$(npm --version)" -ForegroundColor White
Write-Host "  - Backend: dependencias instaladas" -ForegroundColor White
Write-Host "  - Frontend: dependencias instaladas" -ForegroundColor White
Write-Host ""
Write-Host "Proximos passos:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Configure o banco de dados (se necessario)" -ForegroundColor White
Write-Host "2. Para iniciar o sistema, execute:" -ForegroundColor White
Write-Host "   .\start.bat" -ForegroundColor Magenta
Write-Host ""
Write-Host "OU inicie manualmente:" -ForegroundColor White
Write-Host "   Terminal 1: cd backend && npm run dev" -ForegroundColor Magenta
Write-Host "   Terminal 2: cd frontend && npm start" -ForegroundColor Magenta
Write-Host ""
Write-Host "Acesse o sistema em:" -ForegroundColor Cyan
Write-Host "   http://localhost:3000" -ForegroundColor Magenta
Write-Host ""
Write-Host "Documentacao completa:" -ForegroundColor Cyan
Write-Host "   - INSTALACAO_RAPIDA.md" -ForegroundColor White
Write-Host "   - GUIA_INSTALACAO_WINDOWS.md" -ForegroundColor White
Write-Host "   - README.md" -ForegroundColor White
Write-Host ""
Write-Host "Pressione qualquer tecla para sair..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
