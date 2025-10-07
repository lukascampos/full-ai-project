import React, { useState, useEffect } from 'react';
import { productService } from '../services/api';
import { Product } from '../types';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAllProducts();
      setProducts(response.data.products);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setPrice('');
    setStock('');
    setCategory('');
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const productData = {
        name,
        description: description || undefined,
        price: parseFloat(price),
        stock: stock ? parseInt(stock) : undefined,
        category: category || undefined,
      };

      if (editingProduct) {
        await productService.updateProduct(editingProduct.id.toString(), productData);
      } else {
        await productService.createProduct(productData);
      }

      resetForm();
      loadProducts();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao salvar produto');
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description || '');
    setPrice(product.price.toString());
    setStock(product.stock.toString());
    setCategory(product.category || '');
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Deseja realmente excluir este produto?')) return;

    try {
      await productService.deleteProduct(id.toString());
      loadProducts();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao excluir produto');
    }
  };

  if (loading) {
    return <div style={styles.container}><p>Carregando produtos...</p></div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>📦 Produtos</h2>
        <button 
          style={styles.addButton}
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '❌ Cancelar' : '➕ Novo Produto'}
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {showForm && (
        <div style={styles.formContainer}>
          <h3>{editingProduct ? '✏️ Editar Produto' : '➕ Novo Produto'}</h3>
          <form onSubmit={handleSubmit}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Nome *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={styles.input}
                placeholder="Nome do produto"
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Descrição</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{...styles.input, minHeight: '80px', resize: 'vertical' as const}}
                placeholder="Descrição do produto"
              />
            </div>

            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Preço (R$) *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                  style={styles.input}
                  placeholder="0.00"
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Estoque</label>
                <input
                  type="number"
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  style={styles.input}
                  placeholder="0"
                />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Categoria</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={styles.input}
                placeholder="Ex: Eletrônicos, Alimentos, etc"
              />
            </div>

            <div style={styles.buttonGroup}>
              <button type="submit" style={styles.submitButton}>
                {editingProduct ? '💾 Salvar Alterações' : '✅ Cadastrar Produto'}
              </button>
              <button type="button" onClick={resetForm} style={styles.cancelButton}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={styles.productsGrid}>
        {products.length === 0 ? (
          <p style={styles.emptyMessage}>Nenhum produto cadastrado ainda.</p>
        ) : (
          products.map((product) => (
            <div key={product.id} style={styles.productCard}>
              <div style={styles.productHeader}>
                <h3 style={styles.productName}>{product.name}</h3>
                {product.category && (
                  <span style={styles.badge}>{product.category}</span>
                )}
              </div>

              {product.description && (
                <p style={styles.productDescription}>{product.description}</p>
              )}

              <div style={styles.productDetails}>
                <div style={styles.priceSection}>
                  <span style={styles.priceLabel}>Preço:</span>
                  <span style={styles.price}>
                    R$ {parseFloat(product.price.toString()).toFixed(2)}
                  </span>
                </div>
                <div style={styles.stockSection}>
                  <span style={styles.stockLabel}>Estoque:</span>
                  <span style={product.stock > 0 ? styles.stockAvailable : styles.stockUnavailable}>
                    {product.stock} unidades
                  </span>
                </div>
              </div>

              {product.user_name && (
                <p style={styles.userInfo}>Cadastrado por: {product.user_name}</p>
              )}

              <div style={styles.cardActions}>
                <button
                  onClick={() => handleEdit(product)}
                  style={styles.editButton}
                >
                  ✏️ Editar
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  style={styles.deleteButton}
                >
                  🗑️ Excluir
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  addButton: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  formContainer: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
  },
  inputGroup: {
    marginBottom: '1rem',
    flex: 1,
  },
  row: {
    display: 'flex',
    gap: '1rem',
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    color: '#555',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    boxSizing: 'border-box' as const,
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1.5rem',
  },
  submitButton: {
    flex: 1,
    padding: '0.75rem',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  cancelButton: {
    flex: 1,
    padding: '0.75rem',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  error: {
    color: '#dc3545',
    backgroundColor: '#f8d7da',
    padding: '1rem',
    borderRadius: '4px',
    marginBottom: '1rem',
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem',
  },
  emptyMessage: {
    textAlign: 'center' as const,
    color: '#666',
    fontSize: '1.1rem',
    padding: '3rem',
  },
  productCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  productHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1rem',
  },
  productName: {
    margin: 0,
    fontSize: '1.25rem',
    color: '#333',
  },
  badge: {
    backgroundColor: '#17a2b8',
    color: 'white',
    padding: '0.25rem 0.75rem',
    borderRadius: '12px',
    fontSize: '0.85rem',
  },
  productDescription: {
    color: '#666',
    marginBottom: '1rem',
    lineHeight: '1.5',
  },
  productDetails: {
    marginBottom: '1rem',
  },
  priceSection: {
    marginBottom: '0.5rem',
  },
  priceLabel: {
    color: '#666',
    marginRight: '0.5rem',
  },
  price: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#28a745',
  },
  stockSection: {
    marginBottom: '0.5rem',
  },
  stockLabel: {
    color: '#666',
    marginRight: '0.5rem',
  },
  stockAvailable: {
    color: '#28a745',
    fontWeight: 'bold',
  },
  stockUnavailable: {
    color: '#dc3545',
    fontWeight: 'bold',
  },
  userInfo: {
    fontSize: '0.85rem',
    color: '#999',
    marginBottom: '1rem',
  },
  cardActions: {
    display: 'flex',
    gap: '0.5rem',
  },
  editButton: {
    flex: 1,
    padding: '0.5rem',
    backgroundColor: '#ffc107',
    color: '#333',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  deleteButton: {
    flex: 1,
    padding: '0.5rem',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
};

export default Products;
