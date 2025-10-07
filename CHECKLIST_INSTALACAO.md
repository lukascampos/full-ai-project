# ✅ CHECKLIST DE INSTALAÇÃO - WINDOWS

Use este checklist para garantir que tudo foi instalado corretamente.

---

## 📦 INSTALAÇÃO DE COMPONENTES

### 1️⃣ Node.js
- [ ] Baixado de https://nodejs.org/
- [ ] Versão LTS instalada
- [ ] Comando funciona: `node --version`
- [ ] Comando funciona: `npm --version`
- [ ] Versão mínima: v18.x.x

**Testar:**
```powershell
node --version
npm --version
```

---

### 2️⃣ PostgreSQL
- [ ] Baixado de https://www.postgresql.org/download/windows/
- [ ] Instalado com pgAdmin 4
- [ ] Senha do usuário `postgres` anotada: _______________
- [ ] Serviço rodando no Windows
- [ ] Comando funciona: `psql --version`
- [ ] Porta padrão: 5432

**Testar:**
```powershell
psql --version
Get-Service postgresql*
```

---

## 🗄️ CONFIGURAÇÃO DO BANCO

### 3️⃣ Criar Usuário e Banco
- [ ] Conectado ao PostgreSQL: `psql -U postgres`
- [ ] Usuário criado: `cruduser`
- [ ] Senha do usuário: `crud123`
- [ ] Banco criado: `crudapp`
- [ ] Privilégios concedidos
- [ ] Conexão testada: `psql -U cruduser -d crudapp`

**Script executado:**
```sql
CREATE USER cruduser WITH PASSWORD 'crud123' CREATEDB;
CREATE DATABASE crudapp OWNER cruduser;
GRANT ALL PRIVILEGES ON DATABASE crudapp TO cruduser;
```

---

## 📁 CONFIGURAÇÃO DO PROJETO

### 4️⃣ Projeto Baixado
- [ ] Projeto extraído em: C:\projetos\full-ai-project
- [ ] Estrutura de pastas correta
- [ ] Pasta backend/ existe
- [ ] Pasta frontend/ existe

**Localização:**
```
Caminho completo: C:\projetos\full-ai-project
```

---

### 5️⃣ Backend Configurado
- [ ] Arquivo `.env` criado na pasta backend/
- [ ] Dependências instaladas: `npm install`
- [ ] Sem erros na instalação
- [ ] Servidor inicia: `npm run dev`
- [ ] Mensagem: "✅ Banco de dados inicializado com sucesso!"
- [ ] Acessível em: http://localhost:5000

**Conteúdo do .env:**
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=crudapp
DB_USER=cruduser
DB_PASS=crud123
JWT_SECRET=minha_chave_secreta_super_forte_123456789
PORT=5000
```

---

### 6️⃣ Frontend Configurado
- [ ] Dependências instaladas: `npm install`
- [ ] Sem erros na instalação
- [ ] Aplicação inicia: `npm start`
- [ ] Navegador abre automaticamente
- [ ] Acessível em: http://localhost:3000
- [ ] Interface carrega corretamente

---

## 🧪 TESTES FUNCIONAIS

### 7️⃣ Cadastro de Usuário
- [ ] Página de registro carrega
- [ ] Campos aparecem: Nome, Email, CPF, Endereço, Senha
- [ ] Consegue preencher todos os campos
- [ ] Botão "Cadastrar" funciona
- [ ] Mensagem de sucesso aparece
- [ ] Redirecionado para dashboard

**Dados de teste:**
```
Nome: Usuario Teste
Email: teste@email.com
CPF: 123.456.789-00
Endereço: Rua Teste, 123
Senha: teste123
```

---

### 8️⃣ Login
- [ ] Página de login carrega
- [ ] Consegue fazer login com usuário criado
- [ ] Token armazenado no localStorage
- [ ] Redirecionado para dashboard
- [ ] Nome do usuário aparece no header

---

### 9️⃣ Visualização de Usuários
- [ ] Aba "👥 Usuários" aparece
- [ ] Lista de usuários carrega
- [ ] Cards exibem: Nome, Email
- [ ] CPF e Endereço aparecem (se preenchidos)
- [ ] Data de cadastro formatada corretamente

---

### 🔟 Gerenciamento de Produtos
- [ ] Aba "📦 Produtos" aparece
- [ ] Botão "➕ Novo Produto" funciona
- [ ] Formulário de produto abre
- [ ] Campos: Nome, Descrição, Preço, Estoque, Categoria
- [ ] Consegue criar produto
- [ ] Produto aparece na lista
- [ ] Consegue editar produto
- [ ] Consegue excluir produto (com confirmação)

**Produto de teste:**
```
Nome: Produto Teste
Descrição: Descrição do produto teste
Preço: 99.90
Estoque: 10
Categoria: Teste
```

---

## 🔧 COMANDOS ÚTEIS

### Verificar Status
```powershell
# Verificar Node.js e npm
node --version
npm --version

# Verificar PostgreSQL
psql --version
Get-Service postgresql*

# Verificar portas em uso
netstat -ano | findstr "5000"
netstat -ano | findstr "3000"
netstat -ano | findstr "5432"
```

### Iniciar Sistema
```powershell
# Opção 1: Script automático
.\start.bat

# Opção 2: Manual
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm start
```

### Parar Sistema
```
Pressione Ctrl+C em cada terminal
```

### Reiniciar PostgreSQL
```powershell
net stop postgresql-x64-16
net start postgresql-x64-16
```

---

## 🚨 PROBLEMAS COMUNS

### ❌ "node não é reconhecido"
- [ ] PowerShell fechado e reaberto
- [ ] Computador reiniciado
- [ ] Node.js reinstalado

### ❌ "psql não é reconhecido"
- [ ] PATH configurado: C:\Program Files\PostgreSQL\16\bin
- [ ] PowerShell fechado e reaberto
- [ ] Computador reiniciado

### ❌ Erro de conexão com banco
- [ ] PostgreSQL está rodando
- [ ] Senha correta no .env
- [ ] Banco de dados criado
- [ ] Usuário tem privilégios

### ❌ Porta já em uso
- [ ] Porta 5000 livre ou mudada no .env
- [ ] Porta 3000 livre ou aceita alternativa
- [ ] Nenhum outro servidor rodando

### ❌ Dependências não instalam
- [ ] Internet funcionando
- [ ] npm atualizado: `npm install -g npm`
- [ ] Cache limpo: `npm cache clean --force`
- [ ] node_modules deletado e reinstalado

---

## 📊 RESUMO FINAL

### ✅ Tudo Funcionando?
- [ ] Backend rodando sem erros
- [ ] Frontend rodando sem erros
- [ ] Consegue criar usuário
- [ ] Consegue fazer login
- [ ] Consegue criar produto
- [ ] Consegue editar produto
- [ ] Consegue excluir produto
- [ ] Interface responsiva
- [ ] Sem erros no console do navegador

### 📝 Informações Importantes
```
Backend URL: http://localhost:5000
Frontend URL: http://localhost:3000

Banco de Dados:
  Host: localhost
  Porta: 5432
  Nome: crudapp
  Usuário: cruduser
  Senha: crud123

PostgreSQL Admin:
  Usuário: postgres
  Senha: [sua senha]
```

---

## 🎉 PRÓXIMOS PASSOS

Após completar o checklist:

1. [ ] Fazer backup do banco de dados
2. [ ] Criar usuários de teste
3. [ ] Cadastrar produtos de teste
4. [ ] Testar todas as funcionalidades
5. [ ] Documentar senhas em local seguro
6. [ ] Configurar backup automático (opcional)

---

## 📞 SUPORTE

- **README.md** - Visão geral do projeto
- **INSTALACAO_RAPIDA.md** - Guia rápido
- **GUIA_INSTALACAO_WINDOWS.md** - Guia completo detalhado
- **CHANGELOG.md** - Funcionalidades e alterações

---

**Data de Instalação:** ___/___/______
**Instalado por:** _____________________
**Observações:** _____________________
________________________________
________________________________
