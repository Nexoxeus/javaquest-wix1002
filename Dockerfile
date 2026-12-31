FROM node:22-bookworm-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends default-jdk-headless \
  && rm -rf /var/lib/apt/lists/* \
  && javac -version && java -version

WORKDIR /app

COPY package.json server.js ./
COPY public ./public

ENV NODE_ENV=production
ENV PORT=3456
ENV HOST=0.0.0.0

EXPOSE 3456

CMD ["node", "server.js"]
