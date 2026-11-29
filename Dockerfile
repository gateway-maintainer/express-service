# Build and run the service
FROM node:22

WORKDIR /app

COPY . .

RUN npm ci
RUN npm run build

EXPOSE 3000

USER node

CMD ["node", "dist/server.js"]
