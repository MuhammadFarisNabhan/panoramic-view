# FROM nginx:latest
FROM node:20-alpine AS nodeapp

WORKDIR /usr/src/app

COPY server/package*.json ./server/
RUN cd server && npm ci --omit=dev

COPY server/server.js ./server/

FROM nginx:alpine

COPY app/ /usr/share/nginx/html/

# Copy konfigurasi custom nginx
COPY nginx/panoramic.conf /etc/nginx/conf.d/default.conf

COPY --from=nodeapp /usr/src/app/server /nodeapp

CMD ["nginx", "-g", "daemon off;"]