FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY shared/package.json shared/package.json
COPY services/file-service/package.json services/file-service/package.json

RUN npm install --ignore-scripts

COPY shared shared
COPY services/file-service services/file-service

RUN npm run build -w @hrcs/shared

WORKDIR /app/services/file-service
RUN npm run build

EXPOSE 4007
CMD ["npm", "run", "start"]

