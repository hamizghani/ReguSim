FROM node:22-bookworm-slim AS node
FROM python:3.11-bookworm
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/npm
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm
COPY --from=ghcr.io/astral-sh/uv:0.9.26 /uv /uvx /bin/

WORKDIR /app
COPY package.json package-lock.json ./
COPY frontend/package.json frontend/package-lock.json ./frontend/
COPY backend/pyproject.toml backend/uv.lock ./backend/
RUN npm ci && npm ci --prefix frontend && cd backend && uv sync --no-install-project

COPY . .
RUN cd backend && uv sync
EXPOSE 3000 5001
CMD ["npm", "run", "dev"]
