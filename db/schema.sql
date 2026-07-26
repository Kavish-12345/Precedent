CREATE TABLE deploys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  diff_text TEXT NOT NULL,
  commit_msg TEXT NOT NULL,
  tenant_scope STRING,
  embedding VECTOR(384),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE outcomes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deploy_id UUID REFERENCES deploys(id),
  isolation_breach BOOL DEFAULT false,
  severity STRING,
  tenant_affected STRING,
  resolution_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE agent_decisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  new_deploy_id UUID REFERENCES deploys(id),
  matched_deploy_id UUID REFERENCES deploys(id),
  similarity_score FLOAT,
  risk_verdict STRING,
  reasoning TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);