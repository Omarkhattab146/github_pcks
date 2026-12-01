FROM node:20-alpine
WORKDIR /app
COPY index.js .
USER node
EXPOSE 8000
CMD ["node", "index.js"]
