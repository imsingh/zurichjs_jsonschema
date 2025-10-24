# syntax=docker/dockerfile:1
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN apk add --no-cache curl \
	&& npm install --omit=dev

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
