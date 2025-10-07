import React from 'react';
import { User } from '../types';

interface UserCardProps {
  user: User;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.avatar}>
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div style={styles.userInfo}>
          <h3 style={styles.name}>{user.name}</h3>
          <p style={styles.email}>{user.email}</p>
        </div>
      </div>
      {(user.cpf || user.endereco) && (
        <div style={styles.details}>
          {user.cpf && (
            <p style={styles.detailItem}>
              <strong>CPF:</strong> {user.cpf}
            </p>
          )}
          {user.endereco && (
            <p style={styles.detailItem}>
              <strong>Endereço:</strong> {user.endereco}
            </p>
          )}
        </div>
      )}
      <div style={styles.footer}>
        <span style={styles.date}>
          📅 Cadastrado em: {formatDate(user.created_at)}
        </span>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    border: '1px solid #e1e5e9',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    cursor: 'pointer',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  avatar: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    backgroundColor: '#007bff',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    marginRight: '1rem',
  },
  userInfo: {
    flex: 1,
  },
  name: {
    margin: '0 0 0.25rem 0',
    color: '#333',
    fontSize: '1.1rem',
  },
  email: {
    margin: 0,
    color: '#666',
    fontSize: '0.9rem',
  },
  details: {
    marginBottom: '1rem',
    paddingBottom: '0.5rem',
  },
  detailItem: {
    margin: '0.5rem 0',
    color: '#555',
    fontSize: '0.9rem',
  },
  footer: {
    borderTop: '1px solid #eee',
    paddingTop: '0.75rem',
  },
  date: {
    fontSize: '0.8rem',
    color: '#888',
  },
};

export default UserCard;
