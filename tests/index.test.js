const assert = require("node:assert/strict");
const http = require("node:http");
const test = require("node:test");
const { createHandler } = require("../index.js");

function listen(server) {
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(server.address().port));
  });
}

function readBody(port) {
  return new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:${port}`, (res) => {
      let data = "";
      res.on("data", (chunk) => {
        data += chunk;
      });
      res.on("end", () => resolve(data));
    }).on("error", reject);
  });
}

test("server replies with the message and the row count", async () => {
  const query = async () => ({ rows: [{ count: 3 }] });
  const server = http.createServer(createHandler(query, "hello gh pck"));
  const port = await listen(server);

  try {
    const body = await readBody(port);
    assert.equal(body, "hello gh pck\nrows: 3\n");
  } finally {
    await new Promise((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  }
});
