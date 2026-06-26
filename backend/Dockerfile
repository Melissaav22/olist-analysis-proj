FROM node:20-slim

WORKDIR /app

# Copia solo package.json primero (optimización de cache de Docker)
COPY package*.json ./

RUN npm install

# Copia el resto del código
COPY . .

EXPOSE 3001

CMD ["npm", "run", "start:dev"]