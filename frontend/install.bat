@echo off
echo ========================================
echo Instalando Frontend - Projeto CRUD
echo ========================================
echo.

echo Limpando instalacoes anteriores...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json

echo.
echo Instalando dependencias do NPM...
call npm install

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Instalacao concluida com sucesso!
    echo ========================================
    echo.
    echo Para iniciar o frontend, execute:
    echo   npm start
    echo.
) else (
    echo.
    echo ========================================
    echo ERRO na instalacao!
    echo ========================================
    echo.
    pause
    exit /b 1
)

pause
