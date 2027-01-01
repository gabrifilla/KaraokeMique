import { it, expect, vi, afterEach } from "vitest";
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.resetModules();
  vi.restoreAllMocks();
});

it("sugestões compartilham consulta e cache por 24h, com validação dos vídeos", async () => {
  vi.stubEnv("INTEGRATION_MODE", "real");
  vi.stubEnv("YOUTUBE_API_KEY", "test-key-only");
  const time = vi.spyOn(Date, "now").mockReturnValue(1000000);
  const urls: URL[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string | URL) => {
      const u = new URL(input);
      urls.push(u);
      return new Response(
        JSON.stringify(
          u.pathname.endsWith("/search")
            ? {
                items: ["abcdefghijk", "long0000000"].map((videoId) => ({
                  id: { videoId },
                })),
                nextPageToken: "unused",
              }
            : {
                items: ["abcdefghijk", "long0000000"].map((id, i) => ({
                  id,
                  snippet: {
                    title: "Karaokê",
                    channelTitle: "Canal",
                    liveBroadcastContent: "none",
                    thumbnails: {
                      default: { url: "https://i.ytimg.com/test.jpg" },
                    },
                  },
                  status: { embeddable: true },
                  contentDetails: { duration: i ? "PT20M" : "PT3M" },
                })),
              },
        ),
      );
    }),
  );
  const p = await import("../apps/api/src/youtube.js");
  const [first, second] = await Promise.all([
    p.suggestions("pop-internacional"),
    p.suggestions("pop-internacional"),
  ]);
  expect(first).toEqual(second);
  expect(first.items.map((v) => v.id)).toEqual(["abcdefghijk"]);
  expect(first).not.toHaveProperty("cursor");
  expect(urls[0].searchParams.get("q")).toBe("2000s pop hits karaoke");
  expect(urls[0].searchParams.get("regionCode")).toBe("BR");
  await p.suggestions("pop-internacional");
  expect(urls).toHaveLength(2);
  time.mockReturnValue(1000000 + 24 * 60 * 60 * 1000 + 1);
  await p.suggestions("pop-internacional");
  expect(urls).toHaveLength(4);
});

it("falha das sugestões não inventa catálogo nem repete chamadas durante o cooldown", async () => {
  vi.stubEnv("INTEGRATION_MODE", "real");
  vi.stubEnv("YOUTUBE_API_KEY", "test-key-only");
  const time = vi.spyOn(Date, "now").mockReturnValue(1000000);
  const fetch = vi.fn(
    async () =>
      new Response(
        JSON.stringify({ error: { errors: [{ reason: "quotaExceeded" }] } }),
        { status: 403 },
      ),
  );
  vi.stubGlobal("fetch", fetch);
  const p = await import("../apps/api/src/youtube.js");
  await expect(p.suggestions()).rejects.toMatchObject({
    code: "PROVIDER_QUOTA_EXCEEDED",
  });
  await expect(p.suggestions()).rejects.toMatchObject({
    code: "PROVIDER_QUOTA_EXCEEDED",
  });
  expect(fetch).toHaveBeenCalledTimes(1);
  time.mockReturnValue(1060001);
  await expect(p.suggestions()).rejects.toThrow();
  expect(fetch).toHaveBeenCalledTimes(2);
});

it("sugestões demo permanecem identificadas e sem acesso ao fornecedor", async () => {
  vi.stubEnv("INTEGRATION_MODE", "demo");
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  const p = await import("../apps/api/src/youtube.js");
  expect(await p.suggestions()).toMatchObject({
    mode: "demo",
    items: p.demoVideos,
  });
  expect(fetch).not.toHaveBeenCalled();
});
it("rotação percorre todos os temas antes de repetir, sem aceitar buscas arbitrárias", async () => {
  vi.stubEnv("INTEGRATION_MODE", "demo");
  const p = await import("../apps/api/src/youtube.js");
  expect(p.suggestionThemes.length).toBeGreaterThanOrEqual(10);
  const ids: string[] = [];
  for (let i = 0; i < p.suggestionThemes.length; i++)
    ids.push((await p.suggestions()).theme.id);
  expect(new Set(ids).size).toBe(p.suggestionThemes.length);
  expect((await p.suggestions()).theme.id).toBe(ids[0]);
  await expect(p.suggestions("consulta não cadastrada")).rejects.toMatchObject({
    code: "INVALID_THEME",
  });
});
it("adaptador real envia parâmetros corretos e valida metadados em lote", async () => {
  vi.stubEnv("INTEGRATION_MODE", "real");
  vi.stubEnv("YOUTUBE_API_KEY", "test-key-only");
  const urls: URL[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string | URL) => {
      const u = new URL(input);
      urls.push(u);
      return new Response(
        JSON.stringify(
          u.pathname.endsWith("/search")
            ? {
                items: [{ id: { videoId: "abcdefghijk" } }],
                nextPageToken: "next",
              }
            : {
                items: [
                  {
                    id: "abcdefghijk",
                    snippet: {
                      title: "Música",
                      channelTitle: "Canal",
                      liveBroadcastContent: "none",
                      thumbnails: {
                        medium: {
                          url: "https://i.ytimg.com/vi/abcdefghijk/mqdefault.jpg",
                        },
                      },
                    },
                    status: { embeddable: true },
                    contentDetails: { duration: "PT3M12S" },
                  },
                ],
              },
        ),
        { status: 200 },
      );
    }),
  );
  const provider = await import("../apps/api/src/youtube.js");
  const r = await provider.search("right through me");
  expect(urls[0].searchParams.get("q")).toBe("right through me karaoke");
  expect(urls[0].searchParams.get("videoEmbeddable")).toBe("true");
  expect(urls[1].searchParams.get("id")).toBe("abcdefghijk");
  expect(r.items[0].duration).toBe(192);
  await provider.search("right through me");
  expect(urls).toHaveLength(2);
});
it("sem chave não simula resultados, erro de quota preserva diagnóstico", async () => {
  vi.stubEnv("INTEGRATION_MODE", "real");
  vi.stubEnv("YOUTUBE_API_KEY", "");
  const p = await import("../apps/api/src/youtube.js");
  await expect(p.search("Música")).rejects.toThrow("Configure");
  vi.stubEnv("YOUTUBE_API_KEY", "test-key-only");
  vi.stubGlobal(
    "fetch",
    vi.fn(
      async () =>
        new Response(
          JSON.stringify({ error: { errors: [{ reason: "quotaExceeded" }] } }),
          { status: 403 },
        ),
    ),
  );
  await expect(p.search("Outra música")).rejects.toMatchObject({
    code: "PROVIDER_QUOTA_EXCEEDED",
  });
});
it("recusa live, vídeo longo, sem duração e sem incorporação", async () => {
  vi.stubEnv("INTEGRATION_MODE", "real");
  vi.stubEnv("YOUTUBE_API_KEY", "test-key-only");
  vi.stubGlobal(
    "fetch",
    vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            items: [
              ["live", "PT1M", true],
              ["none", "PT16M", true],
              ["none", "PT0S", true],
              ["none", "PT1M", false],
            ].map(([live, duration, embed]) => ({
              id: "abcdefghijk",
              snippet: { liveBroadcastContent: live },
              status: { embeddable: embed },
              contentDetails: { duration },
            })),
          }),
        ),
    ),
  );
  const p = await import("../apps/api/src/youtube.js");
  await expect(p.validateVideo("abcdefghijk")).rejects.toThrow("indisponível");
});
it("busca põe o KaraFun no topo só quando é a música pedida e pagina sem nova chamada", async () => {
  vi.stubEnv("INTEGRATION_MODE", "real");
  vi.stubEnv("YOUTUBE_API_KEY", "test-key-only");
  const ids = Array.from(
    { length: 20 },
    (_, i) => `video${String(i).padStart(6, "0")}`,
  );
  const snippet = (i: number) =>
    i === 15
      ? ["Evidências - Chitãozinho & Xororó | Karaoke", "KaraFun Karaoke"]
      : i === 3
        ? ["Sinônimos - Zé Ramalho | Karaoke", "KaraFun Karaoke"]
        : ["Evidências karaokê", "Outro canal"];
  const urls: URL[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string | URL) => {
      const u = new URL(input);
      urls.push(u);
      return new Response(
        JSON.stringify(
          u.pathname.endsWith("/search")
            ? {
                items: ids.map((videoId) => ({ id: { videoId } })),
                nextPageToken: "NEXT",
              }
            : {
                items: ids.map((id, i) => ({
                  id,
                  snippet: {
                    title: snippet(i)[0],
                    channelTitle: snippet(i)[1],
                    liveBroadcastContent: "none",
                    thumbnails: { default: { url: "https://i.ytimg.com/t" } },
                  },
                  status: { embeddable: true },
                  contentDetails: { duration: "PT3M" },
                })),
              },
        ),
      );
    }),
  );
  const p = await import("../apps/api/src/youtube.js");
  const first = await p.search("evidencias xororo");
  expect(first.items).toHaveLength(12);
  expect(first.items.slice(0, 2).map((v) => v.id)).toEqual([ids[15], ids[0]]);
  expect(first.items[4].id).toBe(ids[3]);
  const second = await p.search("evidencias xororo", first.cursor);
  expect(second.items).toHaveLength(8);
  expect(new Set([...first.items, ...second.items].map((v) => v.id)).size).toBe(
    20,
  );
  expect(urls).toHaveLength(2);
  await p.search("evidencias xororo", second.cursor);
  expect(urls[2].searchParams.get("pageToken")).toBe("NEXT");
});

function stubYouTube(
  answer: (u: URL) => unknown,
  status: (u: URL) => number = () => 200,
) {
  vi.stubEnv("INTEGRATION_MODE", "real");
  vi.stubEnv("YOUTUBE_API_KEY", "test-key-only");
  const calls: string[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string | URL) => {
      const u = new URL(input);
      calls.push(u.pathname.split("/").pop()!);
      return new Response(JSON.stringify(answer(u)), { status: status(u) });
    }),
  );
  return calls;
}
const details = (u: URL) => ({
  items: u.searchParams
    .get("id")!
    .split(",")
    .map((id) => ({
      id,
      snippet: {
        title: id,
        channelTitle: "KaraFun Karaoke",
        liveBroadcastContent: "none",
        thumbnails: { default: { url: "https://i.ytimg.com/t" } },
      },
      status: { embeddable: !id.startsWith("blocked") },
      contentDetails: { duration: "PT3M" },
    })),
});

it("reconhece links de vídeo do YouTube e não confunde com texto", async () => {
  const { videoFromLink } = await import("../apps/api/src/youtube.js");
  for (const link of [
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PL123&index=2",
    "https://m.youtube.com/watch?app=desktop&v=dQw4w9WgXcQ",
    "https://music.youtube.com/watch?v=dQw4w9WgXcQ",
    "youtube.com/shorts/dQw4w9WgXcQ?feature=share",
    "  https://youtu.be/dQw4w9WgXcQ?si=abc  ",
    "Olha essa: https://youtu.be/dQw4w9WgXcQ?t=10",
  ])
    expect(videoFromLink(link), link).toBe("dQw4w9WgXcQ");
  for (const link of [
    "https://www.youtube.com/@karafun",
    "https://www.youtube.com/playlist?list=PL123",
    "https://youtu.be/",
    "https://youtu.be/curto",
  ])
    expect(videoFromLink(link), link).toBeNull();
  for (const text of [
    "Evidências",
    "https://exemplo.com/watch?v=dQw4w9WgXcQ",
    "https://youtube.com.exemplo.com/watch?v=dQw4w9WgXcQ",
  ])
    expect(videoFromLink(text), text).toBeUndefined();
});

it("link colado valida só aquele vídeo, sem gastar busca", async () => {
  const calls = stubYouTube(details);
  const p = await import("../apps/api/src/youtube.js");
  const long = `https://www.youtube.com/watch?v=dQw4w9WgXcQ&pp=${"x".repeat(200)}`;
  const r = await p.search(long);
  expect(r).toMatchObject({ source: "link", items: [{ id: "dQw4w9WgXcQ" }] });
  expect(calls).toEqual(["videos"]);
  await expect(p.search("https://youtu.be/blocked0000")).rejects.toMatchObject({
    code: "VIDEO_UNAVAILABLE",
  });
  await expect(
    p.search("https://www.youtube.com/@karafun"),
  ).rejects.toMatchObject({ code: "INVALID_LINK" });
});

it("catálogo responde antes do YouTube, pagina e só gasta busca quando precisa", async () => {
  const calls = stubYouTube((u) =>
    u.pathname.endsWith("/search")
      ? { items: [{ id: { videoId: "youtube0000" } }] }
      : details(u),
  );
  const catalog = await import("../apps/api/src/catalog.js");
  const p = await import("../apps/api/src/youtube.js");
  catalog.setCatalog([
    { id: "abbaqueen00", title: "Dancing Queen - ABBA | Karaoke Version" },
    { id: "queen000001", title: "Don't Stop Me Now - Queen | Karaoke Version" },
    {
      id: "evidencias0",
      title: "Evidências - Chitãozinho & Xororó | Karaoke Version | KaraFun",
    },
    ...Array.from({ length: 14 }, (_, i) => ({
      id: `beatles${String(i).padStart(4, "0")}`,
      title: `Song ${i} - The Beatles | Karaoke Version`,
    })),
    { id: "blocked0001", title: "Bloqueada - Fulano | Karaoke Version" },
  ]);
  expect(catalog.searchCatalog("queen")).toEqual([
    "queen000001",
    "abbaqueen00",
  ]);
  expect(catalog.searchCatalog("dont stop me now")).toEqual(["queen000001"]);
  expect(catalog.searchCatalog("version")).toEqual([]);
  const r = await p.search("evidencias do chitaozinho karaoke");
  expect(r).toMatchObject({
    source: "catalog",
    items: [{ id: "evidencias0" }],
  });
  const first = await p.search("the beatles");
  const second = await p.search("the beatles", first.cursor);
  expect([first.items.length, second.items.length]).toEqual([12, 2]);
  expect(second.cursor).toBeUndefined();
  expect(calls).not.toContain("search");
  // Todos indisponíveis ou pedido explícito: aí sim vai ao YouTube.
  expect(await p.search("bloqueada")).toMatchObject({ source: "youtube" });
  expect(await p.search("evidencias", "", true)).toMatchObject({
    source: "youtube",
    items: [{ id: "youtube0000" }],
  });
  expect(calls.filter((c) => c === "search")).toHaveLength(2);
});

it("fim das buscas do dia sugere colar o link", async () => {
  stubYouTube(
    () => ({ error: { errors: [{ reason: "quotaExceeded" }] } }),
    () => 403,
  );
  const p = await import("../apps/api/src/youtube.js");
  await expect(p.search("Qualquer música")).rejects.toThrow("Cole aqui o link");
  await expect(p.validateVideo("dQw4w9WgXcQ")).rejects.toThrow(
    "não respondeu agora",
  );
});

it("lista do canal usa a playlist de envios e lê a página", async () => {
  const calls = stubYouTube((u) =>
    u.pathname.endsWith("/channels")
      ? {
          items: [
            { contentDetails: { relatedPlaylists: { uploads: "UUteste" } } },
          ],
        }
      : {
          items: [
            {
              snippet: {
                title: "Evidências",
                resourceId: { videoId: "evidencias0" },
              },
            },
          ],
          nextPageToken: u.searchParams.get("pageToken") ? undefined : "P2",
        },
  );
  const p = await import("../apps/api/src/youtube.js");
  expect(await p.uploadsPage("UCteste")).toEqual({
    items: [{ id: "evidencias0", title: "Evidências" }],
    next: "P2",
  });
  expect((await p.uploadsPage("UCteste", "P2")).next).toBeUndefined();
  expect(calls).toEqual(["channels", "playlistItems", "playlistItems"]);
});
