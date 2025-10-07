@echo off
echo ========================================
echo   INICIANDO SISTEMA CRUD
echo ========================================
echo.

cd /d "%~dp0"

echo Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERRO] Node.js nao encontrado!
    pause
    exit /b 1
)

echo.
echo Iniciando Backend...
start "CRUD Backend" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul

echo.
echo Iniciando Frontend...
start "CRUD Frontend" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo   SISTEMA INICIADO!
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Duas janelas foram abertas:
echo   - CRUD Backend (nao feche!)
echo   - CRUD Frontend (nao feche!)
echo.
echo Para parar o sistema, feche as duas janelas
echo ou pressione Ctrl+C em cada uma.
echo.
pause
