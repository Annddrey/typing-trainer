FROM node:22-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm install --ignore-scripts
COPY . .
RUN npm run build:client
RUN npm run build:server

FROM node:22-slim
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/package*.json ./
COPY --from=build /app/server ./server
RUN npm ci --omit=dev
ENV NODE_ENV=production
EXPOSE 3000
CMD ["npx", "tsx", "server/server.ts"]