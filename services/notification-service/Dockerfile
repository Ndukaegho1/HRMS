FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY shared/package.json shared/package.json
COPY services/notification-service/package.json services/notification-service/package.json

RUN npm install --ignore-scripts

COPY shared shared
COPY services/notification-service services/notification-service

RUN npm run build -w @hrcs/shared

WORKDIR /app/services/notification-service
RUN npm run build

EXPOSE 4008
CMD ["npm", "run", "start"]

