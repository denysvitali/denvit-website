FROM node:22-bookworm-slim AS builder
RUN apt-get update && apt-get install -y --no-install-recommends fonts-dejavu-core
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM caddy:2-alpine
COPY --from=builder /app/dist /srv
COPY Caddyfile /etc/caddy/Caddyfile
