# Pull official base image
FROM node:18-alpine

# Set working directory
WORKDIR /vinglet

# Add `/vinglet/node_modules/.bin` to $PATH
ENV PATH /vinglet/node_modules/.bin:$PATH

# Install index dependencies
COPY package.json ./
COPY pnpm-lock.yaml ./

RUN npm install pm2@latest pnpm -g
RUN pnpm install

# Add index
COPY . ./

# Build Application
RUN pnpm build

# Expose the port passed inside arguments
EXPOSE 5050

# Start Application
CMD ["pm2-runtime", "start", "./pm2/ecosystem.config.js"]
