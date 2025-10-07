#!/bin/bash

# 🚀 Script de Instalação Automática - CRUD App
echo "🚀 Iniciando instalação da aplicação CRUD..."

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Função para verificar se um comando foi bem-sucedido
check_command() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ $1 - Sucesso${NC}"
    else
        echo -e "${RED}❌ $1 - Falhou${NC}"
        exit 1
    fi
}

# 1. Verificar Node.js
echo -e "${YELLOW}📦 Verificando Node.js...${NC}"
node --version
check_command "Verificação do Node.js"

# 2. Verificar npm
echo -e "${YELLOW}📦 Verificando npm...${NC}"
npm --version
check_command "Verificação do npm"

# 3. Instalar PostgreSQL (se não existir)
echo -e "${YELLOW}🐘 Verificando PostgreSQL...${NC}"
if ! command -v psql &> /dev/null; then
    echo -e "${YELLOW}Instalando PostgreSQL...${NC}"
    sudo apt update && sudo apt install postgresql postgresql-contrib -y
    check_command "Instalação do PostgreSQL"
else
    echo -e "${GREEN}✅ PostgreSQL já instalado${NC}"
fi

# 4. Iniciar PostgreSQL
echo -e "${YELLOW}🚀 Iniciando PostgreSQL...${NC}"
sudo systemctl start postgresql
sudo systemctl enable postgresql
check_command "Inicialização do PostgreSQL"

# 5. Configurar banco de dados
echo -e "${YELLOW}⚙️ Configurando banco de dados...${NC}"
sudo -u postgres psql -c "CREATE USER cruduser WITH PASSWORD 'crud123' CREATEDB;" 2>/dev/null || echo "Usuário já existe"
sudo -u postgres createdb -O cruduser crudapp 2>/dev/null || echo "Banco já existe"
check_command "Configuração do banco de dados"

# 6. Instalar dependências do backend
echo -e "${YELLOW}📦 Instalando dependências do backend...${NC}"
cd backend
npm install
check_command "Instalação das dependências do backend"

# 7. Instalar dependências do frontend
echo -e "${YELLOW}📦 Instalando dependências do frontend...${NC}"
cd ../frontend
npm install
check_command "Instalação das dependências do frontend"

# 8. Voltar para o diretório raiz
cd ..

echo ""
echo -e "${GREEN}🎉 INSTALAÇÃO CONCLUÍDA COM SUCESSO! 🎉${NC}"
echo ""
echo -e "${YELLOW}📋 Para iniciar a aplicação:${NC}"
echo ""
echo -e "${GREEN}1. Backend (Terminal 1):${NC}"
echo "   cd backend && npm run dev"
echo ""
echo -e "${GREEN}2. Frontend (Terminal 2):${NC}"
echo "   cd frontend && npm start"
echo ""
echo -e "${GREEN}3. Acessar no navegador:${NC}"
echo "   http://localhost:3000"
echo ""
echo -e "${YELLOW}🔑 Credenciais do banco:${NC}"
echo "   Usuário: cruduser"
echo "   Senha: crud123"
echo "   Banco: crudapp"
echo ""
