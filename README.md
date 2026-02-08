# 🔗 URL Shortener - NestJS

API profissional para encurtamento de URLs desenvolvida com **NestJS**, **Prisma** e **PostgreSQL**.

## ✨ Funcionalidades

- ✅ Autenticação JWT (Login/Registro)
- ✅ Encurtamento de URLs com slugs customizados
- ✅ Redirecionamento automático
- ✅ Contador de cliques
- ✅ Documentação interativa com Swagger
- ✅ Integração com Docker

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- Docker & Docker Compose

### Passos
1. Clone o repositório:
```bash
git clone https://github.com/alguemqualquer123/encurtador_url_nestjs.git
cd encurtador_url_nestjs
```

2. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

3. Suba os containers do banco de dados:
```bash
docker-compose up -d
```

4. Instale as dependências e inicie:
```bash
npm install
npx prisma migrate dev
npm run start:dev
```

## 📡 API
- **Redirecionamento**: `http://localhost:3000/r/:slug`
- **Docs**: `http://localhost:3000/docs`
- **Prefix**: `api/v1`