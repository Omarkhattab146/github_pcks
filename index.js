const http = require("node:http");
const { Client } = require("pg");

const port = 8000;
const message = process.env.ORCHADEMY_MESSAGE || "hello gh pck";

function createHandler(query, text) {
  return async function handler(req, res) {
    const result = await query("SELECT COUNT(*)::int AS count FROM greetings");
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(text + "\nrows: " + result.rows[0].count + "\n");
  };
}

async function main() {
  const client = new Client({
    host: process.env.PGHOST,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
    database: process.env.PGDATABASE,
  });

  await client.connect();
  await client.query(
    "CREATE TABLE IF NOT EXISTS greetings (id serial PRIMARY KEY, message text)"
  );
  await client.query("INSERT INTO greetings (message) VALUES ($1)", [message]);

  const server = http.createServer(
    createHandler((sql) => client.query(sql), message)
  );

  server.listen(port, "0.0.0.0", () => {
    console.log(`listening on ${port}`);
  });
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

module.exports = { createHandler };
