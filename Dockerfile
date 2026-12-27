FROM node:26-slim AS base
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

FROM base AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY web/package.json web/
COPY api/package.json api/
RUN npm ci
COPY . .
RUN cd api && npx prisma generate
RUN npm run build
RUN npm prune --omit=dev

FROM base
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/web/dist ./web/dist
COPY --from=build /app/api/package.json ./api/
COPY --from=build /app/api/dist ./api/dist
COPY --from=build /app/api/prisma7.config.ts ./api/
COPY --from=build /app/api/prisma ./api/prisma
RUN mkdir -p api/uploads && chown node:node api/uploads
ARG APP_VERSION=dev
ENV APP_VERSION=$APP_VERSION
LABEL org.opencontainers.image.source=https://github.com/ryczekmateusz/red-agent
USER node
WORKDIR /app/api
EXPOSE 3000
CMD ["node", "dist/main.js"]