# 🚀 INSTALAÇÃO RÁPIDA - WINDOWS

## 📋 Pré-requisitos
Instale primeiro (em ordem):

1. **Node.js** (v18 ou superior)
   - Download: https://nodejs.org/
   - Baixe a versão LTS
   - Instale com as opções padrão

2. **PostgreSQL** (v12 ou superior)
   - Download: https://www.postgresql.org/download/windows/
   - Durante instalação, anote a senha do usuário `postgres`
   - Porta padrão: 5432

---

## ⚡ Instalação Automática

### Passo 1: Configurar Banco de Dados

Abra o PowerShell como Administrador e execute:

```powershell
# Conectar ao PostgreSQL
psql -U postgres

# Dentro do psql, execute:
CREATE USER cruduser WITH PASSWORD 'crud123' CREATEDB;
CREATE DATABASE crudapp OWNER cruduser;
GRANT ALL PRIVILEGES ON DATABASE crudapp TO cruduser;
\q
```

**OU** use o script SQL:
```powershell
psql -U postgres -f setup_database.sql
```

---

### Passo 2: Instalar Backend

No PowerShell, navegue até a pasta do projeto e execute:

```powershell
cd backend
.\install.bat
```

Ou manualmente:
```powershell
cd backend
npm install
```

---

### Passo 3: Instalar Frontend

```powershell
cd ..\frontend
.\install.bat
```

Ou manualmente:
```powershell
cd frontend
npm install
```

---

## ▶️ Executar o Sistema

### Opção 1: Script Automático (Recomendado)

Na pasta raiz do projeto, execute:
```powershell
.\start.bat
```

Isso vai abrir 2 janelas:
- Backend na porta 5000
- Frontend na porta 3000

### Opção 2: Manual

**Terminal 1 (Backend):**
```powershell
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```powershell
cd frontend
npm start
```

---

## 🌐 Acessar o Sistema

Abra o navegador em: **http://localhost:3000**

---

## 📁 Estrutura de Arquivos

```
full-ai-project/
├── start.bat                 # Inicia todo o sistema
├── setup_database.sql        # Configura o banco
├── GUIA_INSTALACAO_WINDOWS.md  # Guia completo
├── backend/
│   ├── install.bat           # Instala backend
│   ├── .env                  # Configurações (criar)
│   └── package.json
└── frontend/
    ├── install.bat           # Instala frontend
    └── package.json
```

---

## 🔧 Configuração do .env

O arquivo `.env` será criado automaticamente pelo `install.bat` com:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=crudapp
DB_USER=cruduser
DB_PASS=crud123
JWT_SECRET=minha_chave_secreta_super_forte_123456789
PORT=5000
```

Se precisar criar manualmente, crie este arquivo na pasta `backend/`.

---

## ✅ Verificação

Após instalação, verifique:

1. ✅ Node.js instalado: `node --version`
2. ✅ PostgreSQL instalado: `psql --version`
3. ✅ Banco criado: `psql -U cruduser -d crudapp`
4. ✅ Backend rodando: http://localhost:5000
5. ✅ Frontend rodando: http://localhost:3000

---

## 🚨 Problemas Comuns

### "node não é reconhecido"
- Feche e abra um NOVO PowerShell
- Reinicie o computador

### "psql não é reconhecido"
- Adicione ao PATH: `C:\Program Files\PostgreSQL\16\bin`
- Reinicie o PowerShell

### "Erro ao conectar no banco"
- Verifique se PostgreSQL está rodando:
  ```powershell
  Get-Service postgresql*
  ```
- Inicie se necessário:
  ```powershell
  net start postgresql-x64-16
  ```

### Porta 5000 ou 3000 já em uso
- Mude a porta no `.env` (backend)
- Aceite outra porta quando o React perguntar (frontend)

---

## 📞 Suporte

Para guia completo e detalhado, veja:
- **GUIA_INSTALACAO_WINDOWS.md**

Para documentação das funcionalidades:
- **README.md**
- **CHANGELOG.md**

---

## 🎯 Próximos Passos

1. ✅ Crie uma conta no sistema
2. ✅ Cadastre usuários e produtos
3. ✅ Teste todas as funcionalidades
4. ✅ Faça backup do banco regularmente

---

**Desenvolvido com ❤️ usando Node.js, React e PostgreSQL**
