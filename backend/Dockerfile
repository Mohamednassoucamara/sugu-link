# Utiliser Node
FROM node:20-alpine

# Dossier de travail
WORKDIR /app

# Copier package.json
COPY package*.json ./

# Installer dépendances
RUN npm install

# Copier le reste
COPY . .

# Build TypeScript (si tu utilises tsc)
RUN npm run build

# Exposer le port
EXPOSE 3000

# Lancer en production
CMD ["npm", "run", "start"]