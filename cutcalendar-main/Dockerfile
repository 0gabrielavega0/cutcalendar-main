# pull official base image
FROM node:18.12.0-alpine3.16

# set working directory
WORKDIR /app

# add /app/node_modules/.bin to $PATH
ENV PATH /app/node_modules/.bin:$PATH
ENV PNPM_HOME /app/.pnpm
ENV PATH $PNPM_HOME:$PATH

# install pnpm
RUN npm install -g pnpm

# install app dependencies using pnpm
COPY package.json ./
COPY pnpm-lock.yaml ./
RUN pnpm install

# add app
COPY . .

# build the project (this assumes that you have a "build" script in your package.json)
RUN pnpm run build

# install serve to serve the build folder
RUN pnpm add -g serve

# command to serve the build directory
CMD ["serve", "-s", "dist"]