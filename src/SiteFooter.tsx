import { Link } from "react-router";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container container--wide footer__grid">
        <div>
          <p className="footer__brand">FixBike</p>
          <p className="footer__tagline">
            Fahrradverleih Koblenz · Verkauf · Ersatzteile —{" "}
            <Link to="/verleih">Verleih</Link> · <Link to="/verkauf">Verkauf</Link> ·{" "}
            <Link to="/ersatzteile">Ersatzteile</Link> ·{" "}
            <Link to="/kontakt">Kontakt</Link>
          </p>
        </div>
      </div>

      <div className="legal-extra container container--wide" id="rechtliches">
        <div className="payment-icons" aria-label="Zahlungsarten">
          <p className="payment-icons__label">Zahlungsarten:</p>
          <div className="payment-icons__row">
            <span className="payment-icons__item" role="img" aria-label="Visa">
              <svg viewBox="0 0 72 28" aria-hidden="true">
                <text x="36" y="21" textAnchor="middle" fill="currentColor" fontFamily="Outfit, Arial, sans-serif" fontSize="20" fontStyle="italic" fontWeight="700">
                  VISA
                </text>
              </svg>
            </span>
            <span className="payment-icons__item" role="img" aria-label="Mastercard">
              <svg viewBox="0 0 46 28" aria-hidden="true">
                <circle cx="17" cy="14" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="29" cy="14" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" />
              </svg>
            </span>
            <span className="payment-icons__item" role="img" aria-label="PayPal">
              <svg viewBox="0 0 86 28" aria-hidden="true">
                <text x="0" y="21" fill="currentColor" fontFamily="Outfit, Arial, sans-serif" fontSize="18" fontStyle="italic" fontWeight="700">
                  PayPal
                </text>
              </svg>
            </span>
            <span className="payment-icons__item" role="img" aria-label="Bar und IBAN">
              <svg viewBox="0 0 92 28" aria-hidden="true">
                <rect x="1" y="6" width="28" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="15" cy="14" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <text x="36" y="20" fill="currentColor" fontFamily="Outfit, Arial, sans-serif" fontSize="13" fontWeight="700">
                  IBAN
                </text>
              </svg>
            </span>
            <span className="payment-icons__item" role="img" aria-label="SEPA Lastschrift">
              <svg viewBox="0 0 78 28" aria-hidden="true">
                <circle cx="12" cy="14" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <text x="12" y="18" textAnchor="middle" fill="currentColor" fontFamily="Outfit, Arial, sans-serif" fontSize="12" fontWeight="700">
                  €
                </text>
                <text x="26" y="20" fill="currentColor" fontFamily="Outfit, Arial, sans-serif" fontSize="14" fontWeight="700">
                  SEPA
                </text>
              </svg>
            </span>
          </div>
        </div>
      </div>

      <div className="footer__bottom container container--wide">
        <div className="footer__bottom-row">
          <p>© {new Date().getFullYear()} FixBike · fixbike.online</p>
          <p className="footer__page-meta" lang="de">
            Zuletzt aktualisiert: November 2026
          </p>
          <p className="footer__designer-credit">
            Web Design{" "}
            <a
              href="https://www.agrmultimedia.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              AGRMULTIMEDIA
            </a>{" "}
            Agron Osmani
          </p>
        </div>
        <p className="footer__photos">
          Symbolfotos über{" "}
          <a
            href="https://www.pexels.com/license/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pexels
          </a>{" "}
          — kann durch eigene Betriebsfotos ersetzt werden.
        </p>
      </div>
      <nav className="legal-bar" aria-label="Rechtliches">
        <Link to="/datenschutz">Datenschutzerklärung</Link>
        <Link to="/agb">AGB / Nutzungsbedingungen</Link>
        <Link to="/cookies">Cookies</Link>
        <Link to="/impressum">Impressum</Link>
      </nav>
    </footer>
  );
}
