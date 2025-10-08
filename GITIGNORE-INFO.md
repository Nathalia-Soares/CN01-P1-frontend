# .gitignore - Car Rental Frontend

## 📝 Configuração do .gitignore

Este arquivo `.gitignore` foi configurado especificamente para o projeto React Car Rental e inclui:

### 🚫 Arquivos e pastas ignorados:

#### **Dependencies**
- `node_modules/` - Dependências npm
- `.pnp` e `.pnp.js` - Yarn PnP
- `jspm_packages/` - JSPM packages

#### **Build e Deploy**
- `/build` - Build de produção do React
- `dist/` - Distribuição
- `.next` - Next.js (se usado)
- `.vercel` - Vercel deploy
- `.netlify` - Netlify deploy

#### **Environment Variables**
- `.env` - Variáveis de ambiente principais
- `.env.local` - Variáveis locais
- `.env.development.local` - Desenvolvimento
- `.env.test.local` - Testes
- `.env.production.local` - Produção

#### **IDE e Editor**
- `.vscode/` - Visual Studio Code settings
- `.idea/` - IntelliJ/WebStorm
- `*.swp`, `*.swo` - Vim swap files

#### **Sistema Operacional**
- `.DS_Store` - macOS
- `Thumbs.db` - Windows
- `desktop.ini` - Windows

#### **Logs**
- `npm-debug.log*` - NPM logs
- `yarn-debug.log*` - Yarn logs
- `*.log` - Logs gerais

#### **Cache e Temporários**
- `.npm` - NPM cache
- `.eslintcache` - ESLint cache
- `.stylelintcache` - Stylelint cache
- `tmp/`, `temp/` - Diretórios temporários

#### **Testing**
- `/coverage` - Cobertura de testes
- `.nyc_output` - NYC coverage
- `.pytest_cache/` - Pytest cache

#### **Docker**
- `.dockerignore` - Docker ignore file

#### **Outros**
- `*.backup`, `*.bak` - Arquivos de backup
- `*.db`, `*.sqlite` - Bancos de dados
- `*.tgz` - Arquivos tar.gz

## ⚠️ Arquivos importantes NÃO ignorados:

### ✅ Incluídos no Git:
- `package.json` - Dependências do projeto
- `package-lock.json` - Lock das versões
- `public/` - Arquivos públicos
- `src/` - Código fonte
- `tailwind.config.js` - Configuração Tailwind
- `postcss.config.js` - PostCSS config
- `Dockerfile` - Container config
- `docker-compose.yml` - Docker Compose
- `.env.example` - Template de environment

## 🔧 Configurações especiais:

### Environment Files
```bash
# Ignorado (não deve ser commitado)
.env

# Incluído (template para outros desenvolvedores)
.env.example
```

### Build Folders
```bash
# Ignorado (gerado automaticamente)
/build
dist/

# Incluído (código fonte)
src/
public/
```

## 📋 Checklist de segurança:

### ✅ Verificar se está ignorado:
- [ ] `.env` com credenciais
- [ ] `node_modules/`
- [ ] Logs com informações sensíveis
- [ ] Arquivos de backup
- [ ] Cache de IDE

### ⚠️ Nunca commitar:
- Senhas ou tokens
- Chaves de API
- Credenciais de banco
- Certificados privados
- Dados pessoais

## 🚀 Para novos desenvolvedores:

1. Clone o repositório
2. Copie `.env.example` para `.env`
3. Configure suas variáveis locais
4. Execute `npm install`
5. Execute `npm start`

## 📝 Manutenção:

- Revisar periodicamente se novos tipos de arquivo precisam ser ignorados
- Verificar se arquivos sensíveis não estão sendo commitados
- Manter `.env.example` atualizado como template