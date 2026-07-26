require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.COCKROACHDB_URL,
});

async function main() {
  await pool.query('DROP TABLE IF EXISTS agent_decisions');
  await pool.query('DROP TABLE IF EXISTS outcomes');
  await pool.query('DROP TABLE IF EXISTS deploys');
  console.log('Tables dropped.');

  await pool.query(`
    CREATE TABLE deploys (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      diff_text TEXT NOT NULL,
      commit_msg TEXT NOT NULL,
      tenant_scope STRING,
      embedding VECTOR(384),
      created_at TIMESTAMPTZ DEFAULT now()
    )
  `);

  await pool.query(`
    CREATE TABLE outcomes (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      deploy_id UUID REFERENCES deploys(id),
      isolation_breach BOOL DEFAULT false,
      severity STRING,
      tenant_affected STRING,
      resolution_notes TEXT,
      created_at TIMESTAMPTZ DEFAULT now()
    )
  `);

  await pool.query(`
    CREATE TABLE agent_decisions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      new_deploy_id UUID REFERENCES deploys(id),
      matched_deploy_id UUID REFERENCES deploys(id),
      similarity_score FLOAT,
      risk_verdict STRING,
      reasoning TEXT,
      created_at TIMESTAMPTZ DEFAULT now()
    )
  `);

  console.log('Schema recreated with VECTOR(384).');
  await pool.end();
}

main().catch((err) => {
  console.error('Failed:', err);
  process.exit(1);
});