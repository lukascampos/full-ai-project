import React, { useState, useEffect } from 'react';
import { userService } from '../services/api';
import { User } from '../types';
import UserCard from './UserCard';
import Products from './Products';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'users' | 'products'>('users');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await userService.getAllUsers();
      setUsers(response.data.users);
    } catch (err: any) {
      setError('Erro ao carregar usuários');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    onLogout();
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.title}>� Sistema CRUD</h1>
          <div style={styles.userMenu}>
            <span style={styles.welcomeText}>
              Olá, <strong>{user.name}</strong>!
            </span>
            <button onClick={handleLogout} style={styles.logoutButton}>
              🚪 Sair
            </button>
          </div>
        </div>
      </header>

      <nav style={styles.nav}>
        <div style={styles.navContent}>
          <button
            onClick={() => setActiveTab('users')}
            style={activeTab === 'users' ? {...styles.navButton, ...styles.navButtonActive} : styles.navButton}
          >
            👥 Usuários
          </button>
          <button
            onClick={() => setActiveTab('products')}
            style={activeTab === 'products' ? {...styles.navButton, ...styles.navButtonActive} : styles.navButton}
          >
            📦 Produtos
          </button>
        </div>
      </nav>

      <main style={styles.main}>
        {activeTab === 'users' ? (
          <div style={styles.content}>
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>
                📋 Usuários Cadastrados ({users.length})
              </h2>
              <button onClick={fetchUsers} style={styles.refreshButton}>
                🔄 Atualizar
              </button>
            </div>

            {loading && (
              <div style={styles.loading}>
                <p>Carregando usuários...</p>
              </div>
            )}

            {error && (
              <div style={styles.error}>
                <p>{error}</p>
                <button onClick={fetchUsers} style={styles.retryButton}>
                  Tentar novamente
                </button>
              </div>
            )}

            {!loading && !error && users.length === 0 && (
              <div style={styles.empty}>
                <p>Nenhum usuário encontrado.</p>
              </div>
            )}

            {!loading && !error && users.length > 0 && (
              <div style={styles.userGrid}>
                {users.map((userData) => (
                  <UserCard key={userData.id} user={userData} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <Products />
        )}
      </main>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    padding: '1rem 0',
  },
  headerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    margin: 0,
    color: '#333',
  },
  userMenu: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  welcomeText: {
    color: '#666',
  },
  logoutButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  nav: {
    backgroundColor: 'white',
    borderBottom: '2px solid #e9ecef',
    marginBottom: '2rem',
  },
  navContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    gap: '1rem',
  },
  navButton: {
    padding: '1rem 2rem',
    backgroundColor: 'transparent',
    color: '#666',
    border: 'none',
    borderBottom: '2px solid transparent',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
    transition: 'all 0.3s',
  },
  navButtonActive: {
    color: '#007bff',
    borderBottom: '2px solid #007bff',
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem 2rem 2rem',
  },
  content: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '2rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  sectionTitle: {
    margin: 0,
    color: '#333',
  },
  refreshButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#17a2b8',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  loading: {
    textAlign: 'center' as const,
    padding: '2rem',
    color: '#666',
  },
  error: {
    textAlign: 'center' as const,
    padding: '2rem',
    color: '#dc3545',
  },
  retryButton: {
    marginTop: '1rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  empty: {
    textAlign: 'center' as const,
    padding: '2rem',
    color: '#666',
  },
  userGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem',
  },
};

export default Dashboard;
