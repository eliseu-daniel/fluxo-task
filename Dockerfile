FROM node:22-alpine

RUN apk add --no-cache openssl libc6-compat

# pnpm (fixado para evitar problema do pnpm latest com approve-builds)
RUN corepack enable && corepack prepare pnpm@9.15.4 --activate

WORKDIR /app

# Copia apenas manifests para aproveitar cache
COPY package.json pnpm-lock.yaml* ./

# Instala dependências
RUN pnpm install

# Copia o restante do projeto
COPY . .

EXPOSE 3000

# Não executa nada automaticamente
CMD ["sh"]