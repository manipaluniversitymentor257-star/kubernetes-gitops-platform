
# Use an official Node.js image
FROM node:24-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy dependency files first
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy the application source code
COPY --chown=node:node . .

# Run as a non-root user
USER node

# Expose the backend port
EXPOSE 5000

# Start the application
CMD ["npm", "start"]
