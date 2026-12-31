# Verbalyx web — build then serve static via nginx. Proprietary, Czerny Systems.
FROM node:20-alpine AS build
WORKDIR /app
COPY apps/web/package*.json ./
RUN npm install --no-audit --no-fund
COPY apps/web/ ./
RUN npm run build
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
