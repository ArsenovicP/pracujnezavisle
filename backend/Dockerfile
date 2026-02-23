FROM node:20-alpine

WORKDIR /app

# openssl required by Prisma on Alpine
RUN apk add --no-cache openssl

COPY package*.json ./
# Install all deps (including devDeps for tsc)
RUN npm ci --include=dev

COPY prisma ./prisma/
RUN npx prisma generate

COPY . .
RUN npm run build

# Prune dev deps after build
RUN npm prune --omit=dev

COPY start.sh ./
RUN chmod +x start.sh

EXPOSE 3001

CMD ["sh", "start.sh"]
