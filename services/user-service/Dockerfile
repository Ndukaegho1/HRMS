FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY shared/package.json shared/package.json
COPY services/user-service/package.json services/user-service/package.json

RUN npm install --ignore-scripts

COPY shared shared
COPY services/user-service services/user-service

RUN npm run build -w @hrcs/shared

WORKDIR /app/services/user-service
RUN npm run build

EXPOSE 4002
CMD ["npm", "run", "start"]

