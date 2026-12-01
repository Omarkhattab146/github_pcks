const http = require("node:http");

const port = 8000;
const message = process.env.ORCHADEMY_MESSAGE || "hello gh pck";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(message + "\n");
});

server.listen(port, "0.0.0.0", () => {
  console.log(`listening on ${port}`);
});