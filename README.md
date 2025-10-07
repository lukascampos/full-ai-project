# 🚀 APLICAÇÃO CRUD - GUIA COMPLETO

## 📋 Sobre o Projeto

Esta é uma aplicação CRUD (Create, Read, Update, Delete) completa que permite:
- ✅ Cadastro de usuários (com CPF, endereço e email)
- ✅ Login de usuários  
- ✅ Visualização de usuários cadastrados
- ✅ Cadastro completo de produtos (CRUD)
- ✅ Gerenciamento de estoque e preços
- ✅ Interface moderna e responsiva

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **PostgreSQL** - Banco de dados
- **bcryptjs** - Criptografia de senhas
- **jsonwebtoken** - Autenticação JWT
- **cors** - Compartilhamento de recursos
- **dotenv** - Variáveis de ambiente

### Frontend
- **React** - Biblioteca para interface
- **TypeScript** - Tipagem estática
- **Axios** - Cliente HTTP

## 📁 Estrutura do Projeto

```
full-ai-project/
├── install.ps1              # Script de instalação PowerShell
├── start.bat                # Inicia o sistema (Windows)
├── setup_database.sql       # Configuração do banco
├── INSTALACAO_RAPIDA.md     # Guia de instalação rápida
├── GUIA_INSTALACAO_WINDOWS.md  # Guia completo Windows
├── CHANGELOG.md             # Registro de alterações
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── products.js       # NOVO: rotas de produtos
│   ├── install.bat           # Instalador do backend
│   ├── .env                  # Configurações (criar)
│   ├── database.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── UserCard.tsx
│   │   │   └── Products.tsx  # NOVO: gerenciamento de produtos
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── App.tsx
│   └── package.json
└── README.md
```

## 🚦 Como Executar

### 🪟 WINDOWS

#### Instalação Automática (Recomendado)
```powershell
# Execute o instalador PowerShell
.\install.ps1

# Configure o banco de dados (primeira vez)
psql -U postgres -f setup_database.sql

# Inicie o sistema
.\start.bat
```

#### Instalação Manual
```powershell
# Backend
cd backend
.\install.bat
npm run dev

# Frontend (novo terminal)
cd frontend
.\install.bat
npm start
```

📚 **Guia Completo**: Veja `GUIA_INSTALACAO_WINDOWS.md` para instruções detalhadas

---

### 🐧 LINUX/MAC

#### 1. Pré-requisitos
- Node.js (v18 ou superior)
- PostgreSQL
- npm

#### 2. Configuração do Banco de Dados
```bash
# Iniciar PostgreSQL
sudo systemctl start postgresql

# Criar usuário e banco
sudo -u postgres psql -c "CREATE USER cruduser WITH PASSWORD 'crud123' CREATEDB;"
sudo -u postgres createdb -O cruduser crudapp
```

#### 3. Backend
```bash
cd backend
npm install
npm run dev
```
O servidor estará rodando em `http://localhost:5000`

#### 4. Frontend
```bash
cd frontend
npm install
npm start
```
A aplicação estará rodando em `http://localhost:3000`

## 🔑 Variáveis de Ambiente

Arquivo `.env` no backend:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=crudapp
DB_USER=cruduser
DB_PASS=crud123
JWT_SECRET=sua_chave_secreta_muito_forte_aqui_123456
PORT=5000
```

## 📡 Endpoints da API

### Autenticação
- `POST /api/auth/register` - Cadastrar usuário
- `POST /api/auth/login` - Login

### Usuários
- `GET /api/users` - Listar usuários (autenticado)
- `GET /api/users/:id` - Buscar usuário por ID (autenticado)

## 🎯 Funcionalidades

### ✅ Implementadas
1. **Cadastro de Usuário**
   - Nome, email e senha
   - Validação de email único
   - Criptografia de senha
   - Geração automática de JWT

2. **Login**
   - Autenticação por email/senha
   - Validação de credenciais
   - Geração de token JWT

3. **Dashboard**
   - Lista de usuários cadastrados
   - Cards com informações não sensíveis
   - Logout

4. **Segurança**
   - Senhas criptografadas
   - Autenticação JWT
   - Middleware de autenticação
   - CORS configurado

### 🔄 Possíveis Melhorias
- [ ] Edição de perfil
- [ ] Exclusão de usuário
- [ ] Paginação da lista
- [ ] Upload de foto de perfil
- [ ] Filtros e busca
- [ ] Validações mais robustas
- [ ] Recuperação de senha
- [ ] Diferentes níveis de acesso

## 🐛 Troubleshooting

### Problemas Comuns

1. **Erro de conexão com PostgreSQL**
   - Verificar se o PostgreSQL está rodando
   - Confirmar credenciais no .env
   - Verificar se o banco existe

2. **CORS Error**
   - Backend já configurado para aceitar requisições do frontend

3. **Token expirado**
   - Fazer login novamente (token válido por 24h)

## 📚 Scripts Disponíveis

### Backend
- `npm start` - Iniciar em produção
- `npm run dev` - Iniciar em desenvolvimento com nodemon

### Frontend
- `npm start` - Iniciar servidor de desenvolvimento
- `npm run build` - Build para produção
- `npm test` - Executar testes

## 🔒 Segurança

- Senhas são criptografadas com bcrypt
- Tokens JWT com expiração de 24h
- Middleware de autenticação protege rotas
- Informações sensíveis não são expostas na API

## 🎨 Interface

A interface é simples e responsiva, incluindo:
- Formulários de login/cadastro
- Dashboard com lista de usuários
- Cards informativos para cada usuário
- Sistema de navegação intuitivo
