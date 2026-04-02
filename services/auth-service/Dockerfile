FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY shared/package.json shared/package.json
COPY services/auth-service/package.json services/auth-service/package.json

RUN npm install --ignore-scripts

COPY shared shared
COPY services/auth-service services/auth-service

RUN npm run build -w @hrcs/shared

WORKDIR /app/services/auth-service
RUN npm run build

EXPOSE 4001
CMD ["npm", "run", "start"]

