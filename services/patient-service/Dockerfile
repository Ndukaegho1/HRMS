FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY shared/package.json shared/package.json
COPY services/patient-service/package.json services/patient-service/package.json

RUN npm install --ignore-scripts

COPY shared shared
COPY services/patient-service services/patient-service

RUN npm run build -w @hrcs/shared

WORKDIR /app/services/patient-service
RUN npm run build

EXPOSE 4003
CMD ["npm", "run", "start"]

