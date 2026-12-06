FROM mcr.microsoft.com/devcontainers/javascript-node:24-trixie

# Pinned so the deploy tool doesn't change under a rebuild; bump deliberately.
RUN npm install -g firebase-tools@15.38.1 && npm cache clean --force
