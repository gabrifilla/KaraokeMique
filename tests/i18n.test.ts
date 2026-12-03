import { it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { missing, translate } from "../packages/i18n/src/index.js";

const read = (dir: string) =>
  readdirSync(dir)
    .filter((f) => /\.(ts|tsx)$/.test(f))
    .map((f) => readFileSync(join(dir, f), "utf8"));

/** Frases marcadas com tr("…") no app (inclusive quebradas em várias linhas). */
function webKeys() {
  const keys = new Set<string>();
  for (const src of read("apps/web/src"))
    for (const m of src.matchAll(/\btr\(\s*("(?:[^"\\]|\\.)*")/g))
      keys.add(JSON.parse(m[1]));
  return [...keys];
}

/** Mensagens de erro do servidor (requireRule/RuleError) mostradas ao usuário. */
function serverKeys() {
  const keys = new Set<string>();
  const sources = [
    ...read("packages/domain/src"),
    ...read("apps/api/src").filter((s) => !s.includes("deploymentOrigin(")),
  ];
  for (const src of sources)
    for (const m of src.matchAll(
      /(?:requireRule|RuleError)\([^;]*?"[A-Z_]{3,}",\s*("(?:[^"\\]|\\.)*")/gs,
    )) {
      const text = JSON.parse(m[1]);
      if (!/^[A-Z_]+$/.test(text)) keys.add(text);
    }
  return [...keys];
}

it("todo texto do app tem tradução em inglês", () => {
  expect(missing("en", webKeys())).toEqual([]);
});

it("toda mensagem de erro do servidor tem tradução em inglês", () => {
  const technical =
    /YOUTUBE_API_KEY|commandId|INTEGRATION_MODE|TRUST_PROXY|WEB_ORIGIN|ALLOW_HTTP_LAN|Campo inválido/;
  expect(
    missing(
      "en",
      serverKeys().filter((k) => !technical.test(k)),
    ),
  ).toEqual([]);
});

it("traduz com partes variáveis e cai no português quando falta", () => {
  expect(translate("en", "Faltam {0} músicas antes da sua", 3)).toBe(
    "3 songs before yours",
  );
  expect(translate("pt", "Faltam {0} músicas antes da sua", 3)).toBe(
    "Faltam 3 músicas antes da sua",
  );
  expect(translate("en", "Frase que não existe")).toBe("Frase que não existe");
});
