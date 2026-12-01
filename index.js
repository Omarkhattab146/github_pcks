const http = require("node:http");
const { Client } = require("pg");

const port = 8000;
const message = process.env.ORCHADEMY_MESSAGE || "hello gh pck";

const client = new Client({
  host: process.env.PGHOST,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
});

async function main() {
  await client.connect();
  await client.query(
    "CREATE TABLE IF NOT EXISTS greetings (id serial PRIMARY KEY, message text)"
  );
  await client.query("INSERT INTO greetings (message) VALUES ($1)", [message]);

  const server = http.createServer(async (req, res) => {
    const result = await client.query("SELECT COUNT(*)::int AS count FROM greetings");
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(message + "\nrows: " + result.rows[0].count + "\n");
  });

  server.listen(port, "0.0.0.0", () => {
    console.log(`listening on ${port}`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});