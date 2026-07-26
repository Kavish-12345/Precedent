require('dotenv').config();
const { Client } = require('pg');

async function main() {
  const client = new Client({ connectionString: process.env.COCKROACHDB_URL });
  await client.connect();
  const res = await client.query('SHOW TABLES');
  console.log(res.rows);
  await client.end();
}

main().catch(console.error);