-- Run this once in the Neon SQL Editor (console.neon.tech -> your project -> SQL Editor)

CREATE TABLE IF NOT EXISTS analyses (
  id          SERIAL PRIMARY KEY,
  target_role TEXT        NOT NULL,
  score       INT         NOT NULL,
  result      JSONB       NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
