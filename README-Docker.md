# Docker Setup - Locadora de Veículos Frontend

Este projeto inclui configuração Docker para facilitar o desenvolvimento e deploy da aplicação React.

## Arquivos Docker

- `Dockerfile`: Configuração multi-stage para build otimizado
- `.dockerignore`: Exclui arquivos desnecessários do contexto Docker
- `nginx.conf`: Configuração personalizada do Nginx para SPAs React
- `docker-compose.yml`: Orquestração de containers

## Como usar

### Build da imagem

```bash
docker build -t locadora-frontend .
```

### Executar container

```bash
docker run -p 3000:80 locadora-frontend
```

### Usando Docker Compose

```bash
# Build e executar
docker-compose up --build

# Executar em background
docker-compose up -d

# Parar containers
docker-compose down
```

### Desenvolvimento com Docker

Para desenvolvimento, descomente a seção `frontend-dev` no `docker-compose.yml` e execute:

```bash
docker-compose up frontend-dev
```

## Características do Dockerfile

### Multi-stage build
- **Stage 1 (build)**: Instala dependências e faz build da aplicação
- **Stage 2 (production)**: Serve os arquivos estáticos com Nginx

### Otimizações
- Usa `node:18-alpine` para imagem menor
- `npm ci --only=production` para instalação otimizada
- Nginx com compressão gzip
- Headers de segurança configurados
- Cache para assets estáticos
- Health check endpoint

### Nginx Features
- Suporte completo para React Router (SPA)
- Compressão gzip automática
- Headers de segurança
- Cache otimizado para assets
- Endpoint `/health` para health checks

## URLs

- Aplicação: http://localhost:3000
- Health check: http://localhost:3000/health

## Variáveis de Ambiente

Configure as variáveis de ambiente necessárias no arquivo `.env` ou através do Docker:

```bash
docker run -p 3000:80 -e REACT_APP_API_URL=http://localhost:8080 locadora-frontend
```