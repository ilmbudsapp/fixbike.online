import { CONTACT } from "../fixbikeConstants";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
};

const OPERATOR = "FixBike Online — Adem Osmani";
const ADDRESS = `${CONTACT.street}, ${CONTACT.zipCity}, Deutschland`;

export const privacyPolicy = {
  title: "Datenschutzerklärung",
  subtitle: "Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO und BDSG",
  lastUpdated: "November 2026",
  sections: [
    {
      id: "controller",
      title: "1. Verantwortlicher",
      paragraphs: [
        `${OPERATOR}\n${ADDRESS}\nE-Mail: ${CONTACT.email}\nTelefon: ${CONTACT.phoneDisplay}`,
        "Verantwortlich für die Datenverarbeitung auf fixbike.online im Sinne der DSGVO.",
      ],
    },
    {
      id: "overview",
      title: "2. Allgemeine Hinweise",
      paragraphs: [
        "Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung dieser Website, zur Bearbeitung von Miet- und Kontaktanfragen oder zur Erfüllung gesetzlicher Pflichten erforderlich ist.",
        "Diese Erklärung beschreibt den Stand der auf fixbike.online eingesetzten Technologien (Stand November 2026).",
      ],
    },
    {
      id: "hosting",
      title: "3. Hosting",
      paragraphs: [
        "Diese Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA gehostet. Beim Aufruf werden technisch erforderliche Verbindungsdaten verarbeitet.",
        "Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an sicherer Bereitstellung). Übermittlungen in Drittländer können auf Standardvertragsklauseln des Anbieters gestützt sein.",
      ],
    },
    {
      id: "logs",
      title: "4. Server-Logfiles",
      paragraphs: [
        "Der Hosting-Anbieter kann automatisch Daten erfassen (IP-Adresse, Zeitpunkt, aufgerufene URL, Browser-Typ, Referrer). Diese dienen Stabilität, Sicherheit und Fehleranalyse.",
        "Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Eine Zusammenführung mit anderen Daten erfolgt nicht, sofern nicht gesetzlich erforderlich.",
      ],
    },
    {
      id: "contact",
      title: "5. Kontaktformular, Mietanfrage & E-Mail",
      paragraphs: [
        "Wenn Sie uns per E-Mail, WhatsApp-Link oder über das Miet-/Kontaktformular erreichen, verarbeiten wir Ihre Angaben (z. B. Name, E-Mail, Telefon, Nachricht, gewähltes E-Bike) zur Bearbeitung Ihrer Anfrage.",
        "Das Formular nutzt Web3Forms (api.web3forms.com). Ihre Eingaben werden an Web3Forms übermittelt, um die Nachricht an uns weiterzuleiten. Anbieter: Web3Forms. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Kommunikation) bzw. lit. f DSGVO.",
      ],
    },
    {
      id: "storage-local",
      title: "6. Lokale Speicherung (localStorage)",
      paragraphs: [
        "Wir speichern lokal in Ihrem Browser Ihre Cookie-/Einwilligungsentscheidung (fixbike-cookie-consent), damit der Banner nicht bei jedem Besuch erneut erscheint.",
        "Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (technisch notwendige Präferenz) bzw. lit. a DSGVO (Einwilligung für externe Medien).",
      ],
    },
    {
      id: "cookies",
      title: "7. Cookies",
      paragraphs: [
        "Wir setzen keine Marketing- oder Analyse-Cookies ein. Google Analytics, Google Tag Manager und Meta Pixel werden auf dieser Website nicht verwendet.",
        "Externe Inhalte (Google Maps-Karte, YouTube-Video) werden erst geladen, wenn Sie „Alle akzeptieren“ wählen. Bis dahin sehen Sie eine Platzhalter-Ansicht mit Link zur externen Seite. Ihre Auswahl können Sie jederzeit auf der Seite Cookies ändern.",
      ],
    },
    {
      id: "analytics",
      title: "8. Webanalyse / Tracking",
      paragraphs: [
        "Auf fixbike.online ist derzeit kein Google Analytics oder vergleichbares Tracking implementiert. Sollte dies künftig ergänzt werden, erfolgt dies nur nach ausdrücklicher Einwilligung und mit Aktualisierung dieser Erklärung.",
      ],
    },
    {
      id: "fonts",
      title: "9. Schriftarten (lokal gehostet)",
      paragraphs: [
        "Schriftarten (DM Sans, Outfit) werden aus dem eigenen Website-Bundle geladen (.woff2). Es erfolgt keine Verbindung zu fonts.googleapis.com oder fonts.gstatic.com beim Seitenaufruf.",
        "Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.",
      ],
    },
    {
      id: "external",
      title: "10. Externe Inhalte & Links",
      paragraphs: [
        "Die Website enthält Links zu WhatsApp (wa.me), Google Maps (Suche/Navigation), agrmultimedia.com (Webdesign-Credit) und Pexels (Lizenz-Hinweis). Beim Anklicken gelten die Datenschutzhinweise des jeweiligen Anbieters.",
        "Eingebettete Google-Maps-Karten und YouTube-Videos (youtube-nocookie.com) laden nur nach Ihrer Einwilligung über den Cookie-Banner.",
      ],
    },
    {
      id: "ssl",
      title: "11. SSL-/TLS-Verschlüsselung",
      paragraphs: [
        "Diese Website nutzt SSL-/TLS-Verschlüsselung (https://). Eine verschlüsselte Verbindung erkennen Sie an „https://“ in der Adresszeile.",
      ],
    },
    {
      id: "retention",
      title: "12. Speicherdauer",
      paragraphs: [
        "Anfragedaten aus Formularen und E-Mails speichern wir nur so lange, wie für die Bearbeitung, gesetzliche Aufbewahrung oder Rechtsverteidigung erforderlich.",
        "Server-Logdaten werden nach den Richtlinien des Hosting-Anbieters rotiert gelöscht.",
      ],
    },
    {
      id: "rights",
      title: "13. Rechte der betroffenen Personen",
      paragraphs: [
        "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Einwilligungen können Sie jederzeit mit Wirkung für die Zukunft widerrufen.",
        "Beschwerden können Sie bei einer Aufsichtsbehörde einreichen, z. B. beim Landesbeauftragten für den Datenschutz Rheinland-Pfalz.",
      ],
    },
    {
      id: "objection",
      title: "14. Widerspruchsrecht",
      paragraphs: [
        "Verarbeiten wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO, können Sie aus Gründen Ihrer besonderen Situation Widerspruch einlegen: " + CONTACT.email,
      ],
    },
    {
      id: "updates",
      title: "15. Aktualität",
      paragraphs: [
        "Wir passen diese Datenschutzerklärung an, wenn sich Rechtslage oder eingesetzte Dienste ändern.",
      ],
    },
  ] satisfies LegalSection[],
};

export const impressum = {
  title: "Impressum",
  subtitle: "Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz) und § 18 Abs. 2 MStV",
  sections: [
    {
      id: "operator",
      title: "Diensteanbieter",
      paragraphs: [
        "FixBike Online",
        "Adem Osmani — Certified E-Bike Specialist",
        CONTACT.street,
        CONTACT.zipCity,
        "Deutschland",
      ],
    },
    {
      id: "contact",
      title: "Kontakt",
      paragraphs: [
        `E-Mail: ${CONTACT.email}`,
        `Telefon: ${CONTACT.phoneDisplay}`,
        `WhatsApp: ${CONTACT.phoneDisplay}`,
      ],
    },
    {
      id: "tax",
      title: "Steuerliche Angaben",
      paragraphs: [
        `Steuernummer: ${CONTACT.steuernummer}`,
        "Kleinunternehmer gemäß § 19 UStG — es wird keine Umsatzsteuer ausgewiesen.",
        "USt-IdNr.: [falls vorhanden, bitte ergänzen]",
      ],
    },
    {
      id: "profession",
      title: "Berufsbezeichnung",
      paragraphs: [
        "Fahrrad- und E-Bike-Verkauf, Verleih und Ersatzteile",
        "Verliehen in: Bundesrepublik Deutschland",
      ],
    },
    {
      id: "content",
      title: "Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)",
      paragraphs: ["Adem Osmani, Anschrift wie oben"],
    },
    {
      id: "dispute",
      title: "EU-Streitschlichtung",
      paragraphs: [
        "Plattform der EU-Kommission zur Online-Streitbeilegung: https://ec.europa.eu/consumers/odr/",
        "Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen, sofern nicht gesetzlich zwingend.",
      ],
    },
    {
      id: "liability-content",
      title: "Haftung für Inhalte",
      paragraphs: [
        "Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte verantwortlich. Nach §§ 8 bis 10 DDG sind wir nicht verpflichtet, übermittelte fremde Informationen zu überwachen.",
      ],
    },
    {
      id: "liability-links",
      title: "Haftung für Links",
      paragraphs: [
        "Unser Angebot enthält Links zu externen Websites Dritter. Für deren Inhalte ist stets der jeweilige Anbieter verantwortlich.",
      ],
    },
    {
      id: "copyright",
      title: "Urheberrecht",
      paragraphs: [
        "Die durch den Seitenbetreiber erstellten Inhalte unterliegen dem deutschen Urheberrecht. Vervielfältigung bedarf der schriftlichen Zustimmung.",
        "Webdesign: AGR Multimedia (agrmultimedia.com).",
      ],
    },
  ] satisfies LegalSection[],
};

export const terms = {
  title: "AGB / Nutzungsbedingungen",
  subtitle:
    "Allgemeine Geschäftsbedingungen für die Website, den Verleih, den Verkauf und Ersatzteilanfragen · Stand: Dezember 2026",
  sections: [
    {
      id: "scope",
      title: "1. Geltungsbereich",
      paragraphs: [
        `Diese Bedingungen gelten für die Nutzung von fixbike.online sowie für Anfragen und Verträge mit ${OPERATOR}, ${ADDRESS}.`,
        "Abweichende Bedingungen des Kunden werden nicht Vertragsbestandteil, es sei denn, wir stimmen ihnen ausdrücklich in Textform zu.",
      ],
    },
    {
      id: "contract",
      title: "2. Vertragsschluss",
      paragraphs: [
        "Eine Anfrage über das Formular, per E-Mail, Telefon oder WhatsApp ist noch kein Vertrag und keine Reservierung. Es gibt auf dieser Website keine Sofortbuchung und keine Online-Zahlung.",
        "Ein Vertrag kommt erst zustande, wenn wir die Verfügbarkeit bestätigen und Sie das Angebot annehmen. Übergabe, Kauf und Teileklärung erfolgen nach Termin in Koblenz.",
      ],
    },
    {
      id: "rental",
      title: "3. E-Bike-Verleih",
      paragraphs: [
        "Das veröffentlichte Mietangebot beträgt 105 € für 7 Tage (entspricht 15 € pro Tag). Eine kürzere Tagesmiete ist nicht das Standardangebot. Andere Preise nennen wir nur, wenn wir sie vor Vertragsschluss ausdrücklich bestätigen.",
        `Abholung und Rückgabe nach Termin: ${ADDRESS}. Zeiten: Mo–Fr 09:00–18:00, Sa 09:00–14:00, nur nach Vereinbarung.`,
        "Sie nutzen das Rad sorgfältig und geben es zum vereinbarten Zeitpunkt in dem Zustand zurück, in dem Sie es erhalten haben, abzüglich der gewöhnlichen Abnutzung. Für Schäden, die Sie zu vertreten haben, gelten die gesetzlichen Regeln.",
      ],
    },
    {
      id: "sale",
      title: "4. Verkauf und Ersatzteile",
      paragraphs: [
        "Verfügbare Fahrräder, E-Bikes und Ersatzteile sowie deren Preise nennen wir auf Anfrage. Abbildungen auf der Website sind Beispiele, soweit sie als Symbolbild gekennzeichnet sind.",
        "Eine Bestellung über die Website ist nicht möglich. Ausführung und Kompatibilität klären wir persönlich, bevor ein Kaufvertrag zustande kommt.",
      ],
    },
    {
      id: "prices",
      title: "5. Preise und Zahlung",
      paragraphs: [
        "Wir sind Kleinunternehmer nach § 19 UStG. Es wird keine Umsatzsteuer ausgewiesen.",
        "Die Zahlung erfolgt bei Übergabe oder nach der vor Vertragsschluss genannten Vereinbarung, nicht über einen Checkout auf dieser Website. Möglich sind die vor Ort angebotenen Wege, darunter Barzahlung, Überweisung, Karte, PayPal und SEPA-Lastschrift, soweit wir den jeweiligen Weg für den konkreten Vertrag anbieten.",
        "Bis zur vollständigen Zahlung bleiben verkaufte Waren unser Eigentum (§ 449 BGB).",
      ],
    },
    {
      id: "withdrawal",
      title: "6. Widerruf für Verbraucher",
      paragraphs: [
        "Wird der Vertrag in unseren Geschäftsräumen in Koblenz geschlossen, besteht kein gesetzliches Widerrufsrecht. Das gilt für die übliche Abholung und Beratung vor Ort.",
        "Schließen wir mit Ihnen als Verbraucher einen Vertrag ausschließlich über Fernkommunikationsmittel (etwa Telefon, E-Mail oder WhatsApp), ohne dass Sie gleichzeitig in unseren Räumen sind, gilt die folgende Widerrufsbelehrung.",
        "Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Frist beginnt bei einem Miet- oder Dienstvertrag mit dem Vertragsschluss, bei einem Kaufvertrag mit dem Tag, an dem Sie oder ein von Ihnen benannter Dritter die Ware erhalten haben.",
        `Der Widerruf ist zu richten an: ${OPERATOR}, ${ADDRESS}, E-Mail: ${CONTACT.email}, Telefon: ${CONTACT.phoneDisplay}. Es genügt, wenn Sie die Erklärung vor Ablauf der Frist absenden.`,
        "Haben wir auf Ihren Wunsch mit der Miete oder einer Dienstleistung vor Ende der Widerrufsfrist begonnen, zahlen Sie einen angemessenen Betrag für die bis zum Widerruf bereits erbrachte Leistung (§ 357a BGB). Bei einem Kauf erstatten wir erhaltene Zahlungen binnen vierzehn Tagen über dasselbe Zahlungsmittel. Eine Lieferung nach Hause bieten wir nicht an; Rückgabe erfolgt in Koblenz.",
      ],
    },
    {
      id: "liability",
      title: "7. Haftung",
      paragraphs: [
        "Wir haften unbeschränkt für Vorsatz und grobe Fahrlässigkeit sowie für Schäden aus der Verletzung von Leben, Körper oder Gesundheit. Das gilt auch für gesetzliche Produkthaftung und übernommene Garantien.",
        "Bei leichter Fahrlässigkeit haften wir nur für die Verletzung wesentlicher Vertragspflichten, und nur in Höhe des vorhersehbaren, typischen Schadens. Im Übrigen ist die Haftung bei leichter Fahrlässigkeit ausgeschlossen. Diese Grenze gilt auch für unsere Erfüllungsgehilfen.",
      ],
    },
    {
      id: "warranty",
      title: "8. Gewährleistung",
      paragraphs: [
        "Für Verbraucher gelten die gesetzlichen Mängelrechte. Eine Verkürzung dieser Rechte zu Ihren Lasten ist nicht vereinbart.",
      ],
    },
    {
      id: "website",
      title: "9. Nutzung der Website",
      paragraphs: [
        "Inhalte dieser Website dienen der Information. Verfügbarkeit eines konkreten Rades ergibt sich erst aus unserer Bestätigung.",
        "Sie dürfen die Seiten für den eigenen Gebrauch aufrufen. Eine automatisierte massenhafte Abfrage oder eine Nutzung, die den Betrieb stört, ist nicht erlaubt.",
      ],
    },
    {
      id: "final",
      title: "10. Schlussbestimmungen",
      paragraphs: [
        "Es gilt das Recht der Bundesrepublik Deutschland. Zwingende Verbraucherschutzvorschriften des Staates, in dem Sie Ihren gewöhnlichen Aufenthalt haben, bleiben unberührt.",
        "Ein Gerichtsstand zu Ihren Lasten als Verbraucher wird nicht vereinbart. Sind einzelne Klauseln unwirksam, bleibt der Vertrag im Übrigen bestehen.",
        "Informationen zur Online-Streitbeilegung und zur Teilnahme an Streitbeilegungsverfahren stehen im Impressum.",
      ],
    },
  ] satisfies LegalSection[],
};

export const cookieNotice = {
  title: "Cookies",
  subtitle: "Informationen nach § 25 TDDDG und Art. 6 DSGVO · Stand: Dezember 2026",
  sections: [
    {
      id: "what",
      title: "1. Was wir speichern",
      paragraphs: [
        "Diese Website setzt keine Marketing-, Analyse- oder Tracking-Cookies. Google Analytics, Google Tag Manager und Meta Pixel werden nicht verwendet.",
        "Im lokalen Speicher Ihres Browsers (localStorage, Schlüssel fixbike-cookie-consent) merken wir uns nur Ihre Auswahl im Cookie-Hinweis, damit der Hinweis nicht bei jedem Besuch erneut erscheint. Das ist für den Betrieb der Seite erforderlich.",
      ],
    },
    {
      id: "optional",
      title: "2. Optionale externe Inhalte",
      paragraphs: [
        "Google Maps und YouTube laden wir erst, wenn Sie „Alle akzeptieren“ wählen. Vorher sehen Sie einen Platzhalter mit Link zur jeweiligen Seite. Anbieter sind Google Ireland Limited bzw. Google LLC. Dabei können Verbindungsdaten an diese Anbieter übermittelt werden.",
        "Rechtsgrundlage für die optionale Einbindung ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Die notwendige Speicherung Ihrer Auswahl stützen wir auf § 25 Abs. 2 TDDDG und Art. 6 Abs. 1 lit. f DSGVO.",
      ],
    },
    {
      id: "choice",
      title: "3. Auswahl ändern",
      paragraphs: [
        "Sie können Ihre Entscheidung jederzeit mit den Schaltflächen auf dieser Seite ändern oder löschen. „Nur notwendige“ verhindert das Laden von Google Maps und YouTube. „Alle akzeptieren“ erlaubt diese Einbindungen.",
        "Einzelheiten zur Datenverarbeitung stehen in der Datenschutzerklärung.",
      ],
    },
  ] satisfies LegalSection[],
};
