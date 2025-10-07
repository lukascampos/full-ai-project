# 🪟 GUIA COMPLETO DE INSTALAÇÃO - WINDOWS

## 📋 Visão Geral
Este guia ensina como instalar e configurar TODO o necessário para rodar o sistema CRUD em uma máquina Windows "crua" (sem nada instalado).

---

## 📦 PASSO 1: Instalar Node.js e npm

### 1.1 Download
1. Acesse: https://nodejs.org/
2. Baixe a versão **LTS** (recomendada)
3. Execute o instalador `.msi`

### 1.2 Instalação
1. Clique em "Next" em todas as telas
2. **IMPORTANTE**: Marque a opção "Automatically install the necessary tools"
3. Aguarde a instalação completa
4. Clique em "Finish"

### 1.3 Verificar Instalação
Abra o **PowerShell** ou **CMD** e execute:
```powershell
node --version
npm --version
```
Deve aparecer as versões instaladas (ex: v22.x.x e 10.x.x)

---

## 🐘 PASSO 2: Instalar PostgreSQL

### 2.1 Download
1. Acesse: https://www.postgresql.org/download/windows/
2. Clique em "Download the installer"
3. Escolha a versão mais recente (recomendado: PostgreSQL 16.x)
4. Baixe o instalador para Windows x86-64

### 2.2 Instalação
1. Execute o instalador `.exe`
2. Clique em "Next"
3. **Diretório de Instalação**: Deixe padrão (C:\Program Files\PostgreSQL\16)
4. **Componentes**: Marque todos (PostgreSQL Server, pgAdmin 4, Stack Builder, Command Line Tools)
5. **Diretório de Dados**: Deixe padrão
6. **Senha**: Defina uma senha para o usuário `postgres` (ANOTE ESSA SENHA!)
   - Exemplo: `postgres123` (use uma senha forte em produção!)
7. **Porta**: Deixe padrão (5432)
8. **Locale**: Deixe padrão
9. Clique em "Next" e depois "Finish"
10. **Stack Builder**: Pode desmarcar e fechar

### 2.3 Adicionar ao PATH (se necessário)
1. Pressione `Win + Pause` ou vá em Configurações > Sistema > Sobre
2. Clique em "Configurações avançadas do sistema"
3. Clique em "Variáveis de Ambiente"
4. Na seção "Variáveis do sistema", encontre "Path" e clique em "Editar"
5. Adicione: `C:\Program Files\PostgreSQL\16\bin`
6. Clique em "OK" em todas as janelas

### 2.4 Verificar Instalação
Abra um **NOVO PowerShell** e execute:
```powershell
psql --version
```
Deve mostrar a versão do PostgreSQL

---

## 🗄️ PASSO 3: Configurar o Banco de Dados

### 3.1 Abrir PowerShell como Administrador
1. Pressione `Win + X`
2. Escolha "Windows PowerShell (Admin)" ou "Terminal (Admin)"

### 3.2 Acessar PostgreSQL
```powershell
psql -U postgres
```
Digite a senha que você definiu na instalação.

### 3.3 Criar Usuário e Banco de Dados
Execute os seguintes comandos no prompt do PostgreSQL:

```sql
-- Criar usuário
CREATE USER cruduser WITH PASSWORD 'crud123' CREATEDB;

-- Criar banco de dados
CREATE DATABASE crudapp OWNER cruduser;

-- Conceder privilégios
GRANT ALL PRIVILEGES ON DATABASE crudapp TO cruduser;

-- Sair
\q
```

### 3.4 Testar Conexão
```powershell
psql -U cruduser -d crudapp
```
Digite a senha: `crud123`

Se conectar com sucesso, digite `\q` para sair.

---

## 📥 PASSO 4: Baixar o Projeto

### Opção A: Com Git (recomendado)

#### 4.1 Instalar Git
1. Acesse: https://git-scm.com/download/win
2. Baixe e instale o Git para Windows
3. Aceite todas as opções padrão

#### 4.2 Clonar Projeto
```powershell
cd C:\
mkdir projetos
cd projetos
git clone [URL_DO_SEU_REPOSITORIO] full-ai-project
cd full-ai-project
```

### Opção B: Download Manual
1. Baixe o projeto como ZIP
2. Extraia em `C:\projetos\full-ai-project`

---

## ⚙️ PASSO 5: Configurar o Backend

### 5.1 Navegar até a pasta do backend
```powershell
cd C:\projetos\full-ai-project\backend
```

### 5.2 Criar arquivo .env
Crie um arquivo chamado `.env` na pasta `backend` com o seguinte conteúdo:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=crudapp
DB_USER=cruduser
DB_PASS=crud123
JWT_SECRET=minha_chave_secreta_super_forte_123456789
PORT=5000
```

**Como criar o arquivo .env:**
```powershell
# No PowerShell, dentro da pasta backend:
echo "DB_HOST=localhost
DB_PORT=5432
DB_NAME=crudapp
DB_USER=cruduser
DB_PASS=crud123
JWT_SECRET=minha_chave_secreta_super_forte_123456789
PORT=5000" | Out-File -Encoding UTF8 .env
```

### 5.3 Instalar Dependências
```powershell
npm install
```
Aguarde a instalação de todos os pacotes.

### 5.4 Testar Backend
```powershell
npm run dev
```

Você deve ver:
```
🌟 Servidor rodando na porta 5000
📍 Acesse: http://localhost:5000
✅ Banco de dados inicializado com sucesso!
```

Deixe o servidor rodando!

---

## 🎨 PASSO 6: Configurar o Frontend

### 6.1 Abrir NOVO PowerShell/Terminal
Não feche o terminal do backend! Abra uma nova janela.

### 6.2 Navegar até a pasta frontend
```powershell
cd C:\projetos\full-ai-project\frontend
```

### 6.3 Instalar Dependências
```powershell
npm install
```
Aguarde a instalação (pode demorar alguns minutos).

### 6.4 Iniciar Frontend
```powershell
npm start
```

Aguarde... O navegador deve abrir automaticamente em `http://localhost:3000`

---

## 🎉 PASSO 7: Testar o Sistema

### 7.1 Acessar Aplicação
Abra o navegador em: http://localhost:3000

### 7.2 Criar Primeira Conta
1. Clique em "Cadastro"
2. Preencha:
   - Nome: Seu Nome
   - Email: seu@email.com
   - CPF: 123.456.789-00 (opcional)
   - Endereço: Sua rua, 123 (opcional)
   - Senha: senha123
   - Confirmar Senha: senha123
3. Clique em "Cadastrar"

### 7.3 Testar Funcionalidades
1. Veja os usuários cadastrados na aba "👥 Usuários"
2. Clique na aba "📦 Produtos"
3. Clique em "➕ Novo Produto"
4. Cadastre um produto de teste
5. Teste editar e excluir produtos

---

## 🔧 COMANDOS ÚTEIS

### Iniciar Backend
```powershell
cd C:\projetos\full-ai-project\backend
npm run dev
```

### Iniciar Frontend
```powershell
cd C:\projetos\full-ai-project\frontend
npm start
```

### Parar Servidores
Pressione `Ctrl + C` no terminal

### Reiniciar PostgreSQL
```powershell
# Parar
net stop postgresql-x64-16

# Iniciar
net start postgresql-x64-16
```

### Ver Dados no Banco
```powershell
psql -U cruduser -d crudapp
```
Então:
```sql
-- Ver usuários
SELECT * FROM users;

-- Ver produtos
SELECT * FROM products;

-- Sair
\q
```

---

## 🚨 SOLUÇÃO DE PROBLEMAS

### ❌ "node não é reconhecido..."
- Feche e abra um NOVO PowerShell
- Verifique se o Node.js foi instalado corretamente
- Reinicie o computador se necessário

### ❌ "psql não é reconhecido..."
- Adicione PostgreSQL ao PATH (veja Passo 2.3)
- Feche e abra um novo PowerShell
- Reinicie o computador

### ❌ "Erro ao conectar no banco de dados"
- Verifique se o PostgreSQL está rodando:
  ```powershell
  Get-Service postgresql*
  ```
- Inicie o serviço se necessário:
  ```powershell
  net start postgresql-x64-16
  ```

### ❌ "Porta 5000 já em uso"
- Mude a porta no arquivo `.env` do backend
- Exemplo: `PORT=5001`

### ❌ "Porta 3000 já em uso"
- O React vai perguntar se quer usar outra porta
- Digite `Y` e pressione Enter

### ❌ Firewall bloqueando
- Windows pode perguntar se quer permitir Node.js e PostgreSQL
- Clique em "Permitir acesso"

---

## 📋 CHECKLIST DE INSTALAÇÃO

- [ ] Node.js instalado (`node --version` funciona)
- [ ] npm instalado (`npm --version` funciona)
- [ ] PostgreSQL instalado (`psql --version` funciona)
- [ ] Banco de dados `crudapp` criado
- [ ] Usuário `cruduser` criado
- [ ] Projeto baixado
- [ ] Arquivo `.env` criado no backend
- [ ] Dependências do backend instaladas (`npm install`)
- [ ] Dependências do frontend instaladas (`npm install`)
- [ ] Backend rodando na porta 5000
- [ ] Frontend rodando na porta 3000
- [ ] Consegue criar conta e fazer login
- [ ] Consegue criar produtos

---

## 🌐 ACESSO PELA REDE LOCAL (OPCIONAL)

### Para acessar de outros dispositivos na mesma rede:

#### Backend
1. Abra o firewall para a porta 5000
2. Encontre seu IP local:
   ```powershell
   ipconfig
   ```
   Procure por "Endereço IPv4" (ex: 192.168.1.100)

#### Frontend
Edite `frontend/src/services/api.ts`:
```typescript
const API_BASE_URL = 'http://192.168.1.100:5000/api'; // Use seu IP local
```

#### Acesso
Outros dispositivos podem acessar:
- Frontend: `http://192.168.1.100:3000`
- Backend: `http://192.168.1.100:5000`

---

## 📞 SUPORTE

### Comandos de Diagnóstico
```powershell
# Verificar versões
node --version
npm --version
psql --version

# Verificar processos rodando
netstat -ano | findstr "5000"
netstat -ano | findstr "3000"
netstat -ano | findstr "5432"

# Ver logs do PostgreSQL
# Logs ficam em: C:\Program Files\PostgreSQL\16\data\log
```

---

## 🎯 PRÓXIMOS PASSOS

Após instalação completa:
1. ✅ Teste todas as funcionalidades
2. ✅ Crie usuários de teste
3. ✅ Cadastre produtos de teste
4. ✅ Faça backup do banco de dados
5. ✅ Configure ambientes de produção se necessário

---

## 💾 BACKUP DO BANCO DE DADOS

### Fazer Backup
```powershell
pg_dump -U cruduser -d crudapp -f C:\backup\crudapp_backup.sql
```

### Restaurar Backup
```powershell
psql -U cruduser -d crudapp -f C:\backup\crudapp_backup.sql
```

---

## 🎊 CONCLUSÃO

Parabéns! Seu sistema CRUD está rodando no Windows! 🚀

**URLs importantes:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- pgAdmin: http://localhost:5050 (se instalado)

**Próxima vez que ligar o PC:**
1. Abra PowerShell na pasta backend: `npm run dev`
2. Abra outro PowerShell na pasta frontend: `npm start`
3. Acesse http://localhost:3000

Bom desenvolvimento! 🎉
