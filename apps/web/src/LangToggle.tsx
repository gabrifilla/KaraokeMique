import { lang, setLang } from "./i18n";

/** Troca o idioma do aparelho (PT ⇄ EN). */
export function LangToggle() {
  const next = lang === "pt" ? "en" : "pt";
  return (
    <button
      type="button"
      className="quiet text-size-toggle lang-toggle"
      aria-label={next === "en" ? "Switch to English" : "Mudar para português"}
      title={next === "en" ? "English" : "Português"}
      onClick={() => setLang(next)}
    >
      <span aria-hidden="true">🌐 {next.toUpperCase()}</span>
    </button>
  );
}
