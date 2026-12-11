
# Use official Node.js image
FROM node:24-alpine

WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Remove npm from the runtime image.
# The application only needs Node.js to run.
RUN rm -rf /usr/local/lib/node_modules/npm \
    /usr/local/bin/npm \
    /usr/local/bin/npx

# Copy application source
COPY --chown=node:node . .

# Run as non-root user
USER node

EXPOSE 5000

# Start application directly with Node.js
CMD ["node", "server.js"]
