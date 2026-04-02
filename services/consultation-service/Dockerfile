FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY shared/package.json shared/package.json
COPY services/consultation-service/package.json services/consultation-service/package.json

RUN npm install --ignore-scripts

COPY shared shared
COPY services/consultation-service services/consultation-service

RUN npm run build -w @hrcs/shared

WORKDIR /app/services/consultation-service
RUN npm run build

EXPOSE 4004
CMD ["npm", "run", "start"]

