FROM node:20-alpine

WORKDIR /app

COPY package*.json pnpm-lock.yaml ./

RUN npm install -g pnpm && pnpm install

COPY index.js .

EXPOSE 3001

CMD ["node", "index.js"]