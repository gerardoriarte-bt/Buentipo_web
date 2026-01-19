# Alpine distro of 18 version of Node is more secure, efficient and lightweight
# Built for linux/amd64 architecture (x86_64)
FROM --platform=linux/amd64 node:18-alpine

# Set working directory
WORKDIR /usr/src

RUN apk update
RUN apk -U upgrade

RUN yarn cache clean --force

# Copy project files
COPY ./.next/standalone/.next ./.next
COPY ./.next/static/ ./.next/static
COPY ./.next/standalone/node_modules ./node_modules
COPY ./.next/standalone/server.js ./server.js
COPY ./public ./public
COPY ./package.json ./package.json
COPY ./next.config.mjs ./next.config.mjs
COPY ./.env ./.env

# Run the application
# CMD ["yarn", "serve:prod"]
CMD ["node", "server.js"]
