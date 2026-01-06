FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

RUN apk add --no-cache openssl

COPY . .

RUN npx prisma generate

RUN npm run build
RUN cp -r src/generated dist/generated

CMD ["npm", "start"]
