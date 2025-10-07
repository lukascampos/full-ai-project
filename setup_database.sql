-- ========================================
--   SCRIPT DE CONFIGURACAO DO BANCO
--   PostgreSQL - CRUD APP
-- ========================================

-- Execute este script como usuario 'postgres'
-- Comando: psql -U postgres -f setup_database.sql

-- 1. Criar usuario
CREATE USER cruduser WITH PASSWORD 'crud123' CREATEDB;

-- 2. Criar banco de dados
CREATE DATABASE crudapp OWNER cruduser;

-- 3. Conectar ao banco
\c crudapp

-- 4. Conceder privilegios
GRANT ALL PRIVILEGES ON DATABASE crudapp TO cruduser;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO cruduser;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO cruduser;

-- 5. Confirmar
\du cruduser
\l crudapp

-- Mensagens
\echo '========================================';
\echo '  CONFIGURACAO CONCLUIDA!';
\echo '========================================';
\echo '';
\echo 'Usuario criado: cruduser';
\echo 'Banco criado: crudapp';
\echo 'Senha: crud123';
\echo '';
\echo 'Para conectar:';
\echo '  psql -U cruduser -d crudapp';
\echo '';
