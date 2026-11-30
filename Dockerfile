
# Stage 1: Build the React application
FROM node:22-alpine AS build

WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy application source code
COPY . .

# Build production application
RUN npm run build

# Stage 2: Serve application with Nginx
# Stage 2: Serve application with Nginx
FROM nginx:alpine

# Update Alpine packages to receive security patches
RUN apk update && apk upgrade --no-cache

# Copy production build from Stage 1
COPY --from=build /app/dist /usr/share/nginx/html

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose HTTP port
EXPOSE 80
# Monitor application health
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1/health || exit 1
# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
