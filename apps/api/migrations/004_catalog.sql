-- Catálogo local dos canais preferidos: procurar aqui não gasta busca do YouTube.
CREATE TABLE IF NOT EXISTS catalog_videos(
  id text PRIMARY KEY,
  channel_id text NOT NULL,
  title text NOT NULL,
  fetched_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS catalog_syncs(
  channel_id text PRIMARY KEY,
  synced_at timestamptz NOT NULL
);
