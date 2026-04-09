# Étape 1 : build
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

# Étape 2 : serveur nginx
FROM nginx:alpine

# Copier build Vite
COPY --from=builder /app/dist /usr/share/nginx/html

# Exposer port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]