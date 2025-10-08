# Comandos Docker - Car Rental Frontend (sem Nginx)

## 🐳 Como fazer build e executar

### 1. Build da imagem Docker

#### Opção 1: Build simples (usando .env padrão)
```bash
docker build -t locadora-frontend .
```

#### Opção 2: Build com variáveis de ambiente específicas
```bash
docker build \
  --build-arg REACT_APP_API_URL=https://locadora-backend-d3c0bwhrcscccdgr.mexicocentral-01.azurewebsites.net/api \
  --build-arg REACT_APP_APP_NAME="Eni Essi" \
  --build-arg REACT_APP_VERSION="1.0.0" \
  -t locadora-frontend:v1 .
```

### 2. Executar o container

#### Execução básica
```bash
docker run -p 3000:3000 locadora-frontend
```

#### Execução com nome personalizado
```bash
docker run -d --name car-rental-frontend -p 3000:3000 locadora-frontend
```

#### Execução com variáveis de ambiente
```bash
docker run -p 3000:3000 \
  -e REACT_APP_API_URL=https://sua-api.com/api \
  -e REACT_APP_APP_NAME="Seu App" \
  locadora-frontend
```

### 3. Comandos úteis

#### Ver containers rodando
```bash
docker ps
```

#### Ver logs do container
```bash
docker logs car-rental-frontend
```

#### Parar container
```bash
docker stop car-rental-frontend
```

#### Remover container
```bash
docker rm car-rental-frontend
```

### 4. Docker Compose (Recomendado)

#### Executar com docker-compose
```bash
docker-compose up --build
```

#### Executar em background
```bash
docker-compose up -d --build
```

#### Parar todos os serviços
```bash
docker-compose down
```

## 🌐 URLs de acesso

- **Aplicação:** http://localhost:3000

## ✅ Otimizado para Azure App Service

Este Dockerfile foi otimizado para Azure App Service:
- Remove Nginx (que pode causar problemas no Azure)
- Usa `serve` para servir arquivos estáticos
- Porta 3000 (padrão do Azure)
- Single-stage build para simplicidade
- Compatível com Azure Container Registry

## 🚀 Deploy no Azure

### Via Azure Container Registry
```bash
# Build e tag para ACR
docker build -t <seu-acr>.azurecr.io/locadora-frontend:latest .

# Push para ACR
docker push <seu-acr>.azurecr.io/locadora-frontend:latest
```

### Via Azure App Service
- O Dockerfile está otimizado para deploy direto no Azure App Service
- Usa porta 3000 que é automaticamente detectada pelo Azure
- Não requer configurações especiais de proxy

## 🔧 Troubleshooting

### Para Azure App Service
Se houver problemas de startup, verifique:
- A porta 3000 está sendo usada
- As variáveis de ambiente estão configuradas no Azure Portal
- O container está fazendo bind em 0.0.0.0:3000

### Build local
```bash
# Teste local
docker run -p 3000:3000 locadora-frontend
# Acesse: http://localhost:3000
```