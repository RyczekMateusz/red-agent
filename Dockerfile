FROM node:26-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY web/package.json web/
COPY api/package.json api/
RUN npm ci
COPY . .
RUN cd api && npx prisma generate
RUN npm run build
RUN npm prune --omit=dev

FROM node:26-slim
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/web/dist ./web/dist
COPY --from=build /app/api/package.json ./api/
COPY --from=build /app/api/dist ./api/dist
RUN mkdir -p api/uploads && chown node:node api/uploads
USER node
WORKDIR /app/api
EXPOSE 3000
CMD ["node", "dist/main.js"]