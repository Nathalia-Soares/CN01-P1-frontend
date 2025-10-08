# Configuração de Dados e Conexões - Car Rental Frontend

## 📍 Onde estão armazenados os dados de configuração

### 1. **Conexão com Backend**
**Arquivo:** `src/utils/api.js`

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```

- **Variável de ambiente:** `REACT_APP_API_URL`
- **Valor padrão:** `http://localhost:5000/api`
- **Como configurar:** Criar arquivo `.env` na raiz do projeto

### 2. **Dados de Autenticação**
**Local de armazenamento:** `localStorage` do navegador

**Arquivos relacionados:**
- `src/contexts/AuthContext.js` - Gerenciamento do estado de auth
- `src/utils/api.js` - Interceptors para token

**Dados armazenados no localStorage:**
```javascript
localStorage.setItem('token', token);           // JWT token
localStorage.setItem('user', JSON.stringify(userData)); // Dados do usuário
```

### 3. **Configurações de Interceptors**
**Arquivo:** `src/utils/api.js`

- **Request interceptor:** Adiciona automaticamente o token Bearer em todas as requisições
- **Response interceptor:** Remove dados de auth em caso de erro 401

## 🔧 Como configurar

### Variáveis de Ambiente
1. **Crie um arquivo `.env` na raiz do projeto:**
```bash
# .env
REACT_APP_API_URL=http://localhost:5000/api
```

2. **Para produção, use `.env.production`:**
```bash
# .env.production
REACT_APP_API_URL=https://sua-api.com/api
```

### Estrutura de Configuração

#### API Configuration (`src/utils/api.js`)
```javascript
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
```

#### Auth Context (`src/contexts/AuthContext.js`)
- Gerencia estado global de autenticação
- Persiste dados no localStorage
- Fornece métodos login/logout/register

## 📂 Estrutura de Dados

### LocalStorage Keys
- `token` - JWT token de autenticação
- `user` - Objeto JSON com dados do usuário logado

### User Object Structure
```javascript
{
  id: number,
  name: string,
  email: string,
  role: 'admin' | 'customer',
  cpf?: string,
  phone?: string,
  address?: string
}
```

## 🌐 Endpoints da API

### Base URL
- **Desenvolvimento:** `http://localhost:5000/api`
- **Configurável via:** `REACT_APP_API_URL`

### Principais Endpoints
- `POST /auth/login` - Login
- `POST /auth/register` - Cadastro
- `GET /vehicles` - Listar veículos
- `GET /rentals` - Listar locações
- `GET /customers` - Listar clientes (admin)

## 🔐 Segurança

### Token Management
- Token JWT armazenado no localStorage
- Adicionado automaticamente no header: `Authorization: Bearer ${token}`
- Removido automaticamente em caso de erro 401

### Auto-logout
- Implementado via response interceptor
- Limpa localStorage e redireciona para login

## 🚀 Deploy e Produção

### Variáveis de Ambiente por Ambiente

#### Desenvolvimento
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

#### Staging
```bash
REACT_APP_API_URL=https://staging-api.carrental.com/api
```

#### Produção
```bash
REACT_APP_API_URL=https://api.carrental.com/api
```

### Docker Environment
No `Dockerfile`, as variáveis podem ser passadas via `ENV`:
```dockerfile
ENV REACT_APP_API_URL=https://api.carrental.com/api
```

Ou via `docker-compose.yml`:
```yaml
environment:
  - REACT_APP_API_URL=https://api.carrental.com/api
```

## 📝 Exemplo de Uso

### Alterando URL da API
1. Crie/edite o arquivo `.env`:
```bash
REACT_APP_API_URL=https://nova-api.com/api
```

2. Reinicie o servidor de desenvolvimento:
```bash
npm start
```

### Verificando configuração atual
```javascript
console.log('API URL:', process.env.REACT_APP_API_URL);
```

## ⚠️ Importante

- **Prefixo obrigatório:** Todas as variáveis de ambiente do React devem começar com `REACT_APP_`
- **Reinicialização:** Mudanças em `.env` requerem restart do servidor
- **Não commitar:** Adicione `.env` no `.gitignore` (use `.env.example` como template)
- **Segurança:** Nunca exponha tokens ou senhas em variáveis de ambiente do frontend