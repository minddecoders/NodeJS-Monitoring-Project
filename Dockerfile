# Use official Node.js 22 LTS Alpine image for a small attack surface
FROM node:22-alpine

# Set production environment
ENV NODE_ENV=production
ENV PORT=3000

# Create and set working directory inside container
WORKDIR /usr/src/app

# Copy package manifests from src/ first to leverage Docker layer caching
COPY src/package*.json ./

# Install only production dependencies cleanly
RUN npm ci --omit=dev && npm cache clean --force

# Copy the rest of the application source code from src/
COPY src/ ./

# Change ownership of app files to the non-root 'node' user
RUN chown -R node:node /usr/src/app

# Switch to non-root user for container security (passes Checkov CKV_DOCKER_3)
USER node

# Expose the Express server port
EXPOSE 3000

# Built-in healthcheck querying the app's /info endpoint (passes Checkov CKV_DOCKER_2)
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/info || exit 1

# Start the Express server directly using your package.json start command
CMD ["node", "--expose_gc", "server.mjs"]
