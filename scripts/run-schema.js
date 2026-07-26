require('dotenv').config();
const fs = require('fs');
const { Client } = require('pg');

async function main() {
  const client = new Client({ connectionString: process.env.COCKROACHDB_URL });
  await client.connect();
  const schema = fs.readFileSync('db/schema.sql', 'utf8');
  await client.query(schema);
  console.log('Schema applied successfully');
  await client.end();
}

main().catch(console.error);