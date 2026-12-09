FROM node:22-slim AS builder
WORKDIR /app

COPY package.json package-lock.json tsconfig.base.json ./
COPY server/package.json server/
COPY client/package.json client/
RUN npm ci

COPY server/ server/
COPY client/ client/
RUN npm run build

FROM node:22-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
COPY server/package.json server/
RUN npm ci --omit=dev -w server --ignore-scripts && npm cache clean --force

COPY --from=builder /app/server/dist server/dist
COPY --from=builder /app/client/dist client/dist

USER node
EXPOSE 8080
CMD ["node", "server/dist/index.js"]
