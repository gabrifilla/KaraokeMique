import type pg from "pg";

// Canal principal do KaraFun (@karafun). O ID não muda se o nome mudar.
export const CATALOG_CHANNEL = "UCbqcG1rdt9LMwOJN4PyGTKg";
const REFRESH_MS = 24 * 60 * 60 * 1000;
const RETRY_MS = 60 * 60 * 1000;
// Cada página traz 50 vídeos e custa 1 das 10.000 unidades diárias.
const MAX_PAGES = 600;

export type CatalogPage = {
  items: { id: string; title: string }[];
  next?: string;
};
export type ListPage = (
  channelId: string,
  pageToken?: string,
) => Promise<CatalogPage>;
type Entry = { id: string; parts: string[]; text: string; words: Set<string> };

export const words = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{M}|['’]/gu, "")
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) || [];
const phrase = (s: string) => words(s).join(" ");
// Palavras que a pessoa digita, mas que não precisam estar no título.
const IGNORED = new Set(
  "karaoke karafun a o as os e de da do das dos the and of by com".split(" "),
);

let entries: Entry[] = [];
export function setCatalog(videos: { id: string; title: string }[]) {
  entries = videos.map(({ id, title }) => {
    // "Música - Artista | Karaoke Version | KaraFun": só a primeira parte importa.
    const song = title.split("|")[0];
    const text = phrase(song);
    return {
      id,
      parts: song.split(/\s[-–—]\s/).map(phrase),
      text,
      words: new Set(text.split(" ")),
    };
  });
}

/** IDs dos vídeos que têm todas as palavras da busca, do mais parecido ao menos. */
export function searchCatalog(q: string): string[] {
  const typed = words(q).filter((w) => w !== "karaoke" && w !== "karafun");
  const wanted = typed.filter((w) => !IGNORED.has(w));
  if (!wanted.length) return [];
  const full = typed.join(" ");
  const rank = (e: Entry) =>
    e.parts.includes(full) ? 0 : ` ${e.text} `.includes(` ${full} `) ? 1 : 2;
  return entries
    .filter((e) => wanted.every((w) => e.words.has(w)))
    .map((e) => ({ id: e.id, rank: rank(e), size: e.words.size }))
    .sort((a, b) => a.rank - b.rank || a.size - b.size)
    .map((e) => e.id);
}

export async function loadCatalog(pool: pg.Pool) {
  const r = await pool.query("SELECT id,title FROM catalog_videos ORDER BY id");
  setCatalog(r.rows);
}

/** Baixa a lista completa do canal e tira do catálogo o que saiu do YouTube. */
export async function syncCatalog(pool: pg.Pool, list: ListPage) {
  const channel = CATALOG_CHANNEL;
  const started = (await pool.query("SELECT clock_timestamp() AS t")).rows[0].t;
  let token: string | undefined;
  let pages = 0;
  let found = 0;
  do {
    const page = await list(channel, token);
    found += page.items.length;
    await pool.query(
      `INSERT INTO catalog_videos(id,channel_id,title,fetched_at)
       SELECT DISTINCT ON (v.id) v.id,$1,v.title,clock_timestamp()
       FROM unnest($2::text[],$3::text[]) AS v(id,title)
       ON CONFLICT(id) DO UPDATE SET channel_id=$1,title=EXCLUDED.title,fetched_at=EXCLUDED.fetched_at`,
      [channel, page.items.map((v) => v.id), page.items.map((v) => v.title)],
    );
    token = page.next;
  } while (token && ++pages < MAX_PAGES);
  // Só apaga depois de uma lista completa: uma resposta vazia não zera o catálogo.
  if (found && !token)
    await pool.query(
      "DELETE FROM catalog_videos WHERE channel_id=$1 AND fetched_at<$2",
      [channel, started],
    );
  await pool.query(
    "INSERT INTO catalog_syncs VALUES($1,now()) ON CONFLICT(channel_id) DO UPDATE SET synced_at=now()",
    [channel],
  );
  return found;
}

let nextAttempt = 0;
let running = false;
/** Chamado de tempos em tempos; só fala com o YouTube uma vez por dia. */
export async function refreshCatalog(pool: pg.Pool, list: ListPage) {
  if (running || nextAttempt > Date.now()) return;
  running = true;
  try {
    // As regras do YouTube não deixam guardar dados por mais de 30 dias sem atualizar.
    await pool.query(
      "DELETE FROM catalog_videos WHERE fetched_at<now()-interval '30 days'",
    );
    const last = await pool.query(
      "SELECT synced_at FROM catalog_syncs WHERE channel_id=$1",
      [CATALOG_CHANNEL],
    );
    const due = last.rowCount ? +last.rows[0].synced_at + REFRESH_MS : 0;
    if (due > Date.now()) {
      nextAttempt = due;
      return;
    }
    nextAttempt = Date.now() + RETRY_MS;
    const videos = await syncCatalog(pool, list);
    nextAttempt = Date.now() + REFRESH_MS;
    console.log(JSON.stringify({ event: "catalog_synced", videos }));
  } finally {
    running = false;
    await loadCatalog(pool);
  }
}
