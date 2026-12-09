FROM node:24-bookworm-slim

WORKDIR /home/node/dvba

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production
USER node

EXPOSE 3000

CMD ["npm", "start"]