FROM node:22-alpine
WORKDIR /app
COPY . .
ENV NODE_ENV=production DATA_FILE=/app/data/state.json
VOLUME ["/app/data"]
HEALTHCHECK --interval=60s --timeout=5s CMD [ -z "$PORT" ] || wget -qO- http://127.0.0.1:$PORT/health || exit 1
CMD ["node", "index.js"]
