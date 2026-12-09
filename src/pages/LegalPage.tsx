import { useEffect, useState } from "react";
import { Link } from "react-router";

import {
  clearConsent,
  getConsent,
  setConsent,
  type ConsentChoice,
} from "../lib/consent";
import { cookieNotice, impressum, privacyPolicy, terms } from "../legal/legalContent";

function LegalBlock({
  title,
  subtitle,
  sections,
}: {
  title: string;
  subtitle?: string;
  sections: { id: string; title: string; paragraphs: string[] }[];
}) {
  return (
    <div className="legal container container--wide">
      <h1>{title}</h1>
      {subtitle ? <p className="muted small legal__subtitle">{subtitle}</p> : null}
      <div className="legal__sections">
        {sections.map((section) => (
          <section key={section.id} className="legal__section">
            <h2>{section.title}</h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="legal__paragraph">
                {p.split("\n").map((line, lineIdx, arr) => (
                  <span key={lineIdx}>
                    {line}
                    {lineIdx < arr.length - 1 ? <br /> : null}
                  </span>
                ))}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

export function ImpressumPage() {
  return (
    <section className="section">
      <LegalBlock
        title={impressum.title}
        subtitle={impressum.subtitle}
        sections={impressum.sections}
      />
      <div className="legal container container--wide">
        <p className="legal__paragraph">
          Vertragsbedingungen: <Link to="/agb">AGB / Nutzungsbedingungen</Link>
        </p>
      </div>
    </section>
  );
}

export function AgbPage() {
  return (
    <section className="section">
      <LegalBlock title={terms.title} subtitle={terms.subtitle} sections={terms.sections} />
    </section>
  );
}

export function CookiesPage() {
  const [choice, setChoice] = useState<ConsentChoice | "none" | "unknown">("unknown");

  useEffect(() => {
    const sync = () => setChoice(getConsent()?.choice ?? "none");
    sync();
    window.addEventListener("fixbike-consent-change", sync);
    return () => window.removeEventListener("fixbike-consent-change", sync);
  }, []);

  const status =
    choice === "all"
      ? "Aktuell: Alle akzeptieren — Google Maps und YouTube dürfen geladen werden."
      : choice === "essential"
        ? "Aktuell: Nur notwendige Speicherung — Google Maps und YouTube bleiben blockiert."
        : choice === "none"
          ? "Aktuell: noch keine Auswahl gespeichert."
          : "Auswahl wird gelesen …";

  return (
    <section className="section">
      <LegalBlock
        title={cookieNotice.title}
        subtitle={cookieNotice.subtitle}
        sections={cookieNotice.sections}
      />
      <div className="legal container container--wide">
        <p className="legal__paragraph">{status}</p>
        <div className="cookie-page__actions">
          <button type="button" className="btn btn--secondary" onClick={() => setConsent("essential")}>
            Nur notwendige
          </button>
          <button type="button" className="btn btn--primary" onClick={() => setConsent("all")}>
            Alle akzeptieren
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => clearConsent()}>
            Auswahl löschen
          </button>
        </div>
        <p className="legal__paragraph">
          Weitere Informationen: <Link to="/datenschutz">Datenschutzerklärung</Link>
        </p>
      </div>
    </section>
  );
}

export function DatenschutzPage() {
  return (
    <section className="section">
      <LegalBlock
        title={privacyPolicy.title}
        subtitle={`${privacyPolicy.subtitle} · Stand: ${privacyPolicy.lastUpdated}`}
        sections={privacyPolicy.sections}
      />
    </section>
  );
}
