# Deploy Azure App Service - Frontend

## 🚀 Configuração para Azure App Service

O Dockerfile foi otimizado para Azure App Service, removendo o Nginx que pode causar problemas.

### ✅ Mudanças implementadas:

1. **Removido Nginx** - Substituto por `serve` (mais compatível)
2. **Porta 3000** - Padrão do Azure App Service 
3. **Single-stage build** - Mais simples e rápido
4. **Serve estático** - Usa `serve` para servir React build

### 🔧 Dockerfile otimizado:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
RUN npm install -g serve
EXPOSE 3000
CMD ["serve", "-s", "build", "-l", "3000"]
```

### 📋 Configurações no Azure Portal:

#### 1. App Service Configuration
- **Port:** 3000 (detectado automaticamente)
- **Always On:** Enabled
- **ARR Affinity:** Disabled

#### 2. Application Settings
Adicione estas variáveis no Azure Portal:
```
REACT_APP_API_URL = https://locadora-backend-d3c0bwhrcscccdgr.mexicocentral-01.azurewebsites.net/api
REACT_APP_APP_NAME = Eni Essi
REACT_APP_VERSION = 1.0.0
WEBSITES_PORT = 3000
```

#### 3. Startup Command (opcional)
```
serve -s build -l 3000
```

### 🐳 Deploy via Container Registry

#### 1. Build e Push para ACR
```bash
# Login no Azure
az login

# Login no ACR
az acr login --name <seu-acr-name>

# Build e tag
docker build -t <seu-acr>.azurecr.io/locadora-frontend:latest .

# Push
docker push <seu-acr>.azurecr.io/locadora-frontend:latest
```

#### 2. Configurar App Service
```bash
# Criar App Service com container
az webapp create \
  --resource-group <resource-group> \
  --plan <app-service-plan> \
  --name <app-name> \
  --deployment-container-image-name <seu-acr>.azurecr.io/locadora-frontend:latest
```

### 🔄 Deploy via GitHub Actions

Exemplo de workflow:
```yaml
name: Deploy to Azure

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Build and push Docker image
      run: |
        docker build -t ${{ secrets.ACR_NAME }}.azurecr.io/frontend:${{ github.sha }} .
        echo ${{ secrets.ACR_PASSWORD }} | docker login ${{ secrets.ACR_NAME }}.azurecr.io -u ${{ secrets.ACR_USERNAME }} --password-stdin
        docker push ${{ secrets.ACR_NAME }}.azurecr.io/frontend:${{ github.sha }}
    
    - name: Deploy to Azure Web App
      uses: azure/webapps-deploy@v2
      with:
        app-name: '<app-name>'
        images: '${{ secrets.ACR_NAME }}.azurecr.io/frontend:${{ github.sha }}'
```

### 🧪 Teste local

Teste o container localmente antes do deploy:
```bash
# Build
docker build -t locadora-frontend .

# Run
docker run -p 3000:3000 locadora-frontend

# Teste
curl http://localhost:3000
```

### 🔍 Troubleshooting Azure

#### Container não inicia
1. Verifique logs no Azure Portal
2. Confirme que WEBSITES_PORT=3000
3. Verifique se as variáveis de ambiente estão configuradas

#### Build falha
1. Teste build local primeiro
2. Verifique se package.json está correto
3. Confirme que todas as dependências estão listadas

#### App não carrega
1. Verifique se serve está instalado
2. Confirme que build foi gerado corretamente
3. Teste rota de health check

### 📊 Monitoramento

Configure Application Insights para monitorar:
- Performance da aplicação
- Logs de erro
- Métricas de uso
- Alertas de disponibilidade

### 🔒 Segurança

- Configure HTTPS only
- Configure Custom Domain se necessário
- Configure Authentication se necessário
- Review Network Access Restrictions