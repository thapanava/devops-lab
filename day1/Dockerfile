# Base layers: Alpine Linux + Node 24. A fixed tag means builds repeat.
FROM node:24-alpine

# Working folder for every later step and for the running app.
WORKDIR /app

# ONLY the dependency list first. This layer's cache depends on these
# two files alone, so editing server.js won't invalidate it.
COPY package.json package-lock.json ./

# Install exactly what the lock file says, minus dev tools.
# Slowest step, so it sits high up where the cache protects it.
RUN npm ci --omit=dev

# Source code changes most often, so it goes last.
COPY . .

# Metadata only: documents the port. Publishing happens with -p.
EXPOSE 3000

# Exec form (JSON): node runs directly, with no shell wrapped around it.
CMD ["node", "server.js"]
