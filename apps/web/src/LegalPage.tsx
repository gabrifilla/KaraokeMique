import { lang, tr } from "./i18n";
import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icons";
import { Brand } from "./Branding";
import { LangToggle } from "./LangToggle";
import "./tutorial.css";

const EMAIL = "gabrifillac@gmail.com";
export const YOUTUBE_TERMS = "https://www.youtube.com/t/terms";
export const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
export const GIPHY_PRIVACY =
  "https://support.giphy.com/hc/en-us/articles/360032872931-GIPHY-Privacy-Policy";

export const External = ({
  to,
  children,
}: {
  to: string;
  children: ReactNode;
}) => (
  <a href={to} target="_blank" rel="noreferrer">
    {children}
  </a>
);
export const Email = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

type Section = { id: string; title: string; content: ReactNode };
export type LegalText = {
  updated: string;
  intro: ReactNode;
  sections: Section[];
};

export function LegalPage({
  title: heading,
  pt,
  en,
}: {
  /** Em português, com tradução em packages/i18n/src/en.ts. */
  title: string;
  pt: LegalText;
  en: LegalText;
}) {
  const title = useRef<HTMLHeadingElement>(null);
  const text = lang === "en" ? en : pt;
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: "instant" });
    else document.getElementById(location.hash.slice(1))?.scrollIntoView();
    title.current?.focus({ preventScroll: true });
  }, [heading]);
  return (
    <div className="tutorial-shell legal-page">
      <header className="tutorial-header">
        <Link to="/">
          <Icon name="arrow" />
          {tr("Voltar ao início")}
        </Link>
        <Brand />
        <LangToggle />
      </header>
      <main>
        <div className="tutorial-intro">
          <h1 ref={title} tabIndex={-1}>
            {tr(heading)}
          </h1>
          <p>{text.intro}</p>
          <p>
            <small>{text.updated}</small>
          </p>
        </div>
        <div className="tutorial-layout">
          <nav aria-label={tr("Nesta página")}>
            <h2>{tr("Nesta página")}</h2>
            <ol>
              {text.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <ol className="tutorial-steps">
            {text.sections.map((s) => (
              <li key={s.id}>
                <section id={s.id} aria-labelledby={`title-${s.id}`}>
                  <h2 id={`title-${s.id}`}>{s.title}</h2>
                  {s.content}
                </section>
              </li>
            ))}
          </ol>
        </div>
      </main>
    </div>
  );
}
