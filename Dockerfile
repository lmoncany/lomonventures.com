# Production image, built by GitHub Actions (.github/workflows/deploy.yml) and
# pulled by Coolify, so the busy Coolify server no longer builds the site.

FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM caddy:2-alpine
COPY --from=build /app/dist /srv
# The Caddyfile is shared with Railpack, which fills in {{.DIST_DIR}}.
COPY Caddyfile /etc/caddy/Caddyfile
RUN sed -i 's#{{.DIST_DIR}}#/srv#' /etc/caddy/Caddyfile \
  && caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
EXPOSE 80
