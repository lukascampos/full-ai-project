# Frontend - Sistema CRUD

Frontend simples em React (JavaScript) para o Sistema CRUD.

## 📦 Dependências

Apenas as dependências essenciais:
- **React 18** - Biblioteca para interface
- **ReactDOM 18** - Renderização do React
- **Axios** - Cliente HTTP para chamadas à API
- **react-scripts** - Scripts de build e desenvolvimento do Create React App

## 🚀 Instalação

### Windows
```bash
install.bat
```

### Linux/Mac
```bash
chmod +x install.sh
./install.sh
```

### Manual
```bash
npm install
```

## ▶️ Executar

```bash
npm start
```

O frontend será iniciado em `http://localhost:3000`

## 📁 Estrutura

```
src/
├── App.js              # Componente principal
├── index.js            # Entry point
├── index.css           # Estilos globais
├── App.css             # Estilos do App
├── components/         # Componentes React
│   ├── Login.js
│   ├── Register.js
│   ├── Dashboard.js
│   ├── Products.js
│   └── UserCard.js
└── services/
    └── api.js          # Configuração Axios e serviços
```

## 🔗 API

O frontend se conecta ao backend em `http://localhost:5000/api`

Certifique-se de que o backend esteja rodando antes de iniciar o frontend.

## ✨ Funcionalidades

- ✅ Login e Cadastro de usuários
- ✅ Dashboard com listagem de usuários
- ✅ CRUD completo de produtos
- ✅ Interface responsiva
- ✅ Gerenciamento de autenticação com JWT
