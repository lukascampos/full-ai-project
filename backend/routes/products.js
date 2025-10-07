const express = require('express');
const { pool } = require('../database');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Listar todos os produtos
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT p.*, u.name as user_name 
      FROM products p 
      LEFT JOIN users u ON p.user_id = u.id 
      ORDER BY p.created_at DESC
    `);

    res.json({
      products: result.rows,
      total: result.rows.length
    });

  } catch (error) {
    console.error('Erro ao buscar produtos:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Buscar produto por ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(`
      SELECT p.*, u.name as user_name 
      FROM products p 
      LEFT JOIN users u ON p.user_id = u.id 
      WHERE p.id = $1
    `, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    res.json({ product: result.rows[0] });

  } catch (error) {
    console.error('Erro ao buscar produto:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Criar novo produto
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, description, price, stock, category } = req.body;
    const userId = req.user.userId;

    // Validação básica
    if (!name || !price) {
      return res.status(400).json({ error: 'Nome e preço são obrigatórios' });
    }

    if (price < 0) {
      return res.status(400).json({ error: 'Preço deve ser maior ou igual a zero' });
    }

    const result = await pool.query(
      `INSERT INTO products (name, description, price, stock, category, user_id) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING *`,
      [name, description || null, price, stock || 0, category || null, userId]
    );

    res.status(201).json({
      message: 'Produto cadastrado com sucesso',
      product: result.rows[0]
    });

  } catch (error) {
    console.error('Erro ao criar produto:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Atualizar produto
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, stock, category } = req.body;
    const userId = req.user.userId;

    // Verificar se o produto existe e pertence ao usuário
    const checkProduct = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [id]
    );

    if (checkProduct.rows.length === 0) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    // Validação
    if (price && price < 0) {
      return res.status(400).json({ error: 'Preço deve ser maior ou igual a zero' });
    }

    const result = await pool.query(
      `UPDATE products 
       SET name = COALESCE($1, name),
           description = COALESCE($2, description),
           price = COALESCE($3, price),
           stock = COALESCE($4, stock),
           category = COALESCE($5, category),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $6
       RETURNING *`,
      [name, description, price, stock, category, id]
    );

    res.json({
      message: 'Produto atualizado com sucesso',
      product: result.rows[0]
    });

  } catch (error) {
    console.error('Erro ao atualizar produto:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Deletar produto
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Verificar se o produto existe
    const checkProduct = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [id]
    );

    if (checkProduct.rows.length === 0) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    await pool.query('DELETE FROM products WHERE id = $1', [id]);

    res.json({ message: 'Produto deletado com sucesso' });

  } catch (error) {
    console.error('Erro ao deletar produto:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

module.exports = router;
