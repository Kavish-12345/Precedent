require('dotenv').config();
const { Client } = require('pg');

const client = new Client({
  connectionString: process.env.COCKROACHDB_URL,
});

async function main() {
  await client.connect();
  const res = await client.query('SELECT version()');
  console.log(res.rows[0]);
  await client.end();
}

main().catch(console.error);