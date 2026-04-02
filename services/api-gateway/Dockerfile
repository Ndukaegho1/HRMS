FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY shared/package.json shared/package.json
COPY services/api-gateway/package.json services/api-gateway/package.json

RUN npm install --ignore-scripts

COPY shared shared
COPY services/api-gateway services/api-gateway

RUN npm run build -w @hrcs/shared

WORKDIR /app/services/api-gateway
RUN npm run build

EXPOSE 4000
CMD ["npm", "run", "start"]

