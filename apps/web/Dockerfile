# Purpose: Verbalyx web image. Build the Vite app, then serve static assets via nginx.
# Proprietary, All Rights Reserved, Czerny Systems. https://www.czernysystems.com
# Build context is the repository root (see docker-compose.yml):
#   docker build -f apps/web/Dockerfile --build-arg VITE_API_BASE_URL=https://api.example.com/api/v1 .
# VITE_API_BASE_URL is baked into the bundle at BUILD time (Vite inlines import.meta.env);
# setting it as a runtime environment variable has no effect. It must be a URL the visitor's
# browser can reach, not a container-internal hostname.
FROM node:20-alpine AS build
WORKDIR /app
COPY apps/web/package.json apps/web/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY apps/web/ ./
ARG VITE_API_BASE_URL=http://localhost:5080/api/v1
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
RUN npm run build

FROM nginx:alpine
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=15s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1
