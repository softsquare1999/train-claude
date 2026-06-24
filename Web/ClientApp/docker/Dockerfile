FROM caddy:2.7-alpine AS base

LABEL org.opencontainers.image.title="DAD Frontend"
LABEL org.opencontainers.image.authors="Peer<peer_p@softsquaregroup.com>"
LABEL org.opencontainers.image.source="https://git.softsquaregroup.com/softsquare-int/dad-rental-portal"

FROM node:20-bullseye-slim AS build

WORKDIR /web
COPY . ./

ENV NODE_OPTIONS="--max-old-space-size=1024"
ENV NPM_CONFIG_AUDIT=false
ENV NPM_CONFIG_PROCESS=false
ENV NPM_CONFIG_LOG_LEVEL=error
ENV NPM_CONFIG_LEGACY_PEER_DEPS=true

RUN npm ci --loglevel=error && \
    npm run build

FROM base AS runtime

COPY docker/Caddyfile /etc/caddy/Caddyfile

WORKDIR /usr/share/caddy

COPY --from=build /web/dist/dad-rental-portal/browser/ /usr/share/caddy/