-- Idioma de cada aparelho inscrito nos avisos (pt ou en).
ALTER TABLE push_subscriptions ADD COLUMN IF NOT EXISTS lang text NOT NULL DEFAULT 'pt';
