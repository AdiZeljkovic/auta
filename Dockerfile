# Autoankauf – Next.js (standalone) + SQLite (node:sqlite) u jednom kontejneru.
# Node 24: `node:sqlite` je ugrađen (≥ 22.13), pa nema nativnih DB zavisnosti.

FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Javni URL se „peče“ u statičke stranice (canonical, sitemap, OG) – mora biti build arg.
ARG NEXT_PUBLIC_SITE_URL=https://www.example.at
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000 \
    DATA_DIR=/app/data \
    NODE_OPTIONS="--max-old-space-size=256 --disable-warning=ExperimentalWarning"

# Standalone server + statika (Next je namjerno ne kopira u standalone).
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public

# Baza i fotografije – montira se imenovani volumen (vidi docker-compose.yml).
RUN mkdir -p /app/data && chown node:node /app/data
USER node

EXPOSE 3000
CMD ["node", "server.js"]
