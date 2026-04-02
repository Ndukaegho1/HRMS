FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY shared/package.json shared/package.json
COPY services/prescription-service/package.json services/prescription-service/package.json

RUN npm install --ignore-scripts

COPY shared shared
COPY services/prescription-service services/prescription-service

RUN npm run build -w @hrcs/shared

WORKDIR /app/services/prescription-service
RUN npm run build

EXPOSE 4006
CMD ["npm", "run", "start"]

