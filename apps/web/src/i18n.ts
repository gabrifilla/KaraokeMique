import {
  isLang,
  translate,
  type Lang,
} from "../../../packages/i18n/src/index.js";

/**
 * Idioma deste aparelho: escolhido pela pessoa (salvo no navegador), ou
 * ?lang=en|pt no endereço, ou o idioma do navegador (inglês para quem não usa
 * português). Trocar de idioma recarrega a página, então todo texto — inclusive
 * o que é montado uma única vez — já nasce no idioma certo.
 */
const KEY = "karaoke.lang";
function detect(): Lang {
  try {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (isLang(fromUrl)) {
      localStorage.setItem(KEY, fromUrl);
      return fromUrl;
    }
    const saved = localStorage.getItem(KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* sem armazenamento: segue a detecção */
  }
  // Testes automatizados rodam em português, como a maioria das festas.
  if (navigator.webdriver) return "pt";
  const prefs = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];
  return prefs.some((l) => /^pt\b/i.test(l || "")) ? "pt" : "en";
}

export const lang: Lang = typeof window === "undefined" ? "pt" : detect();
if (typeof document !== "undefined")
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";

/** Traduz um texto em português para o idioma do aparelho. */
export function tr(text: string, ...args: unknown[]) {
  return translate(lang, text, ...args);
}

export function setLang(next: Lang) {
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* sem armazenamento: vale só nesta visita */
  }
  const url = new URL(location.href);
  url.searchParams.delete("lang");
  location.replace(url.toString());
}
