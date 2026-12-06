# Build and run the service
FROM node:22 AS build

WORKDIR /app

COPY . .

RUN npm ci
RUN npm run build

FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
COPY data ./data

EXPOSE 3000

USER node

CMD ["node", "dist/server.js"]
