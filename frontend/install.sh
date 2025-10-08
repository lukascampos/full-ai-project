#!/bin/bash

echo "========================================"
echo "Instalando Frontend - Projeto CRUD"
echo "========================================"
echo ""

echo "Limpando instalações anteriores..."
rm -rf node_modules package-lock.json

echo ""
echo "Instalando dependências do NPM..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================"
    echo "Instalação concluída com sucesso!"
    echo "========================================"
    echo ""
    echo "Para iniciar o frontend, execute:"
    echo "  npm start"
    echo ""
else
    echo ""
    echo "========================================"
    echo "ERRO na instalação!"
    echo "========================================"
    echo ""
    exit 1
fi
