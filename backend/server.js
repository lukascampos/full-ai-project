const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { initDB } = require('./database');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Inicializar banco de dados
initDB();

// Rotas
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

// Rota de teste
app.get('/', (req, res) => {
  res.json({ message: '🚀 API CRUD funcionando!' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🌟 Servidor rodando na porta ${PORT}`);
  console.log(`📍 Acesse: http://localhost:${PORT}`);
});
