FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY shared/package.json shared/package.json
COPY services/queue-service/package.json services/queue-service/package.json

RUN npm install --ignore-scripts

COPY shared shared
COPY services/queue-service services/queue-service

RUN npm run build -w @hrcs/shared

WORKDIR /app/services/queue-service
RUN npm run build

EXPOSE 4005
CMD ["npm", "run", "start"]

