ARG NODE_VERSION=24
ARG BUILD_BASE=node:${NODE_VERSION}-slim

FROM ${BUILD_BASE} AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Serve static files with lightweight webserver
FROM nginx:alpine

RUN apk update && \
    apk upgrade && \
    rm -rf /var/cache/apk/*

EXPOSE 80

COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
