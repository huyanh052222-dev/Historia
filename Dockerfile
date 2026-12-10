# syntax=docker/dockerfile:1
# Vietnam History Library — full-stack image (Express API + built Vite SPA in one container).

# ---------- Stage 1: build the frontend (Vite) ----------
FROM node:22 AS web
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json tsconfig.app.json tsconfig.node.json vite.config.ts index.html ./
COPY public ./public
COPY src ./src
RUN npm run build

# ---------- Stage 2: compile the backend (skip sync-corpus; use committed corpus-seed.json) ----------
FROM node:22 AS server-build
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci
COPY server/tsconfig.json ./
COPY server/src ./src
RUN npx tsc -p tsconfig.json

# ---------- Stage 3: runtime (single container serving /api, /uploads and the SPA) ----------
# Full node:22 (Debian) so native deps such as argon2 load without extra system libs.
FROM node:22 AS runtime
ENV NODE_ENV=production
WORKDIR /app

# Production-only backend dependencies (argon2 may compile here; toolchain is present).
COPY server/package.json server/package-lock.json ./server/
RUN cd server && npm ci --omit=dev && npm cache clean --force

# Compiled backend + the runtime data files it reads from disk.
COPY --from=server-build /app/server/dist ./server/dist
COPY server/migrations ./server/migrations
COPY server/src/data/corpus-seed.json ./server/src/data/corpus-seed.json

# Built frontend served by Express when NODE_ENV=production.
COPY --from=web /app/dist ./dist

EXPOSE 4000
CMD ["node", "server/dist/index.js"]
