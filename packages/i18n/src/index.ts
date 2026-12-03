import { en } from "./en.js";

/**
 * Traduções do Karaoke Míque.
 *
 * O texto em português é a própria chave: o código continua legível e, se uma
 * frase ainda não tiver tradução, aparece em português em vez de quebrar.
 * Partes variáveis usam {0}, {1}… na ordem dos argumentos.
 */
export type Lang = "pt" | "en";
export const LANGS: Lang[] = ["pt", "en"];

const dictionaries: Record<Lang, Record<string, string>> = { pt: {}, en };

export function isLang(value: unknown): value is Lang {
  return value === "pt" || value === "en";
}

export function translate(
  lang: Lang,
  text: string,
  ...args: unknown[]
): string {
  const base = dictionaries[lang][text] ?? text;
  return args.length
    ? base.replace(/\{(\d+)\}/g, (match, i) =>
        Number(i) < args.length ? String(args[Number(i)]) : match,
      )
    : base;
}

/** Frases sem tradução para o idioma (usado nos testes). */
export function missing(lang: Lang, texts: string[]) {
  return texts.filter((t) => !(t in dictionaries[lang]));
}
