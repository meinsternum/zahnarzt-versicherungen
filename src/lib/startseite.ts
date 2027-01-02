// Stand 16.11.2026: Lead und FAQ nach Regelwerk Fassung 5 ergänzt (Lead-Konvertierung, Kontaktwege).
// Inhalte der Startseite, gemeinsam für Entwurf A und B (gleiche Inhalte, gleiche Conversion-Logik).
// entwurf: false = von Patrick freigegeben (Livegang 17.11.2026).
// Quelle: Herkunft des Wortlauts (bestehende Startseite, Über-uns-Seite, Pflichthinweis).

export const hero = {
  h1: 'Was passiert mit Praxis und Einkommen, wenn du nicht behandeln kannst?', // Patrick, 02.01.2027
  lead: {
    text: 'Vom Berufsstart bis zur Praxisabgabe.', // neues Design, 26.11.2026 (Patrick: mehr Text braucht es nicht)
    entwurf: false,
  },
  cta: 'Termin wählen', // neues Design, 26.11.2026
  zweit: 'Zu den Fragen', // bestehende Startseite
  eyebrow: 'Absicherung für Zahnärzt*innen', // erste Zeile der H1, damit der Suchbegriff in der Überschrift bleibt
  vertrauen: 'Jede Antwort nennt ihre Quellen und ihren Stand.', // Sachaussage zur Seite, siehe Seitenregeln
};

// Fragen nach Laufbahn (neues Design, von Patrick am 26.11.2026 in der Vorschau freigegeben).
// Die Texte sind Orientierung, keine Fachaussagen; die Chips verlinken auf die Themenseiten.
export const laufbahn = {
  h2: 'Fragen nach Laufbahn',
  lead: 'Such dir die Stufe aus, auf der du gerade stehst.',
  stufen: [
    { titel: 'Studium und Berufsstart', text: 'Was solltest du vor der ersten Stelle absichern?', themen: ['berufsunfaehigkeit', 'krankenversicherung', 'altersvorsorge'] },
    { titel: 'Assistenz und Anstellung', text: 'Bist du über die Praxis ausreichend haftpflichtversichert?', themen: ['berufsunfaehigkeit', 'berufshaftpflicht', 'rechtsschutz', 'krankenversicherung'] },
    { titel: 'Praxis gründen oder übernehmen', text: 'Was regelst du, bevor du unterschreibst?', themen: ['praxisinhalt', 'praxisausfall', 'rechtsschutz', 'cyber', 'berufshaftpflicht'] },
    { titel: 'Praxis führen und abgeben', text: 'Wer zahlt die laufenden Kosten, wenn du ausfällst?', themen: ['praxisausfall', 'unfallversicherung', 'altersvorsorge', 'krankenversicherung'] },
  ],
};

export const themen = {
  h2: 'Fragen nach Thema',
  lead: 'Alle Antworten, sortiert nach Versicherungsart.',
  entwurf: false,
};

export const ablauf = {
  h2: 'So arbeiten wir',
  entwurf: false,
  schritte: [
    {
      titel: 'Termin wählen',
      // Angaben von Patrick, 13.11.2026
      text: 'Du suchst dir online einen Termin für das Erstgespräch aus. Es ist kostenlos und dauert in der Regel etwa eine Stunde.',
    },
    {
      titel: 'Gespräch',
      // Wortlaut nach bestehender Startseite
      text: 'Wir gehen deine Situation in Ruhe gemeinsam durch, per Zoom, telefonisch oder vor Ort in Köln.',
    },
    {
      titel: 'Empfehlung mit Begründung',
      // Wortlaut nach bestehender Startseite, Zeitpunkt und Form von Patrick, 13.11.2026
      text: 'Nach dem Gespräch bekommst du per E-Mail eine verständliche Übersicht: konkrete Empfehlungen und jeweils, warum wir sie dir geben. Entscheiden kannst du danach in Ruhe.',
    },
  ],
};

export const werWirSind = {
  h2: 'Wer wir sind',
  // Wortlaut aus der Über-uns-Seite (freigegeben 12.11.2026); im zweiten Absatz Firmenname durch
  // „das Unternehmen“ ersetzt, damit MEIN STERNUM nicht zu oft erscheint (Patrick, 13.11.2026).
  entwurf: false,
  absaetze: [
    'zahnarzt-versicherungen.de ist ein Angebot der MEIN STERNUM Finanzberatung GmbH aus Köln. Wir beraten Zahnärzt*innen in allen Karrierephasen zu Versicherungen, Finanzanlagen, Finanzierung und Niederlassung. Darüber hinaus beraten wir auch Ärzt*innen.',
    'Patrick Senn hat das Unternehmen 2015 mitgegründet und ist seitdem Geschäftsführer. Ärzt*innen berät er seit 2008, angefangen als Berater bei der HORBACH Wirtschaftsberatung in Köln. Er schreibt und verantwortet die Texte auf dieser Seite.',
  ],
  link: 'Mehr über Patrick Senn und das Team', // bestehende Startseite
};

export const faq = {
  h2: 'Häufige Fragen',
  entwurf: false,
  eintraege: [
    {
      frage: 'Wer steht hinter zahnarzt-versicherungen.de?',
      antwort: 'Die MEIN STERNUM Finanzberatung GmbH aus Köln. Geschäftsführer Patrick Senn schreibt und verantwortet die Texte auf dieser Seite.',
    },
    {
      frage: 'Woher stammen die Angaben auf den Seiten?',
      antwort: 'Die fachlichen Aussagen stützen sich auf Gesetze, Satzungen und weitere Primärquellen. Jede Seite nennt ihre Quellen und das Datum der letzten Prüfung.',
    },
    {
      frage: 'Ersetzen die Seiten eine Beratung?',
      antwort: 'Nein. Die Inhalte sind allgemeine Informationen und ersetzen keine individuelle Beratung.',
    },
    {
      frage: 'Für wen ist die Seite gedacht?',
      antwort: 'Für Zahnärzt*innen in jeder Phase: im Studium, in der Assistenzzeit, angestellt, in der eigenen Praxis und vor der Praxisabgabe.',
    },
    {
      frage: 'Was kostet das Erstgespräch?',
      antwort: 'Nichts. Das Erstgespräch ist kostenlos und verpflichtet dich zu nichts. Danach bekommst du die Empfehlungen per E-Mail und entscheidest in Ruhe.',
    },
    {
      frage: 'Kann ich auch erst eine kurze Frage stellen?',
      antwort: 'Ja. Schreib uns per E-Mail an hallo@meinsternum.de oder per WhatsApp. Kurze Fragen beantworten wir direkt, für mehr schlagen wir ein Gespräch vor.',
    },
    {
      frage: 'Wie läuft ein Gespräch ab?',
      antwort: 'Du buchst online einen Termin. Das Erstgespräch ist kostenlos, dauert in der Regel etwa eine Stunde und findet digital per Zoom, telefonisch oder vor Ort in Köln statt. Die Empfehlungen erhältst du danach per E-Mail.',
    },
  ],
};

export const abschluss = {
  h2: 'Deine Frage ist nicht dabei?', // neues Design, 26.11.2026
  text: 'Schick uns eine kurze Nachricht oder such dir direkt einen Termin aus.',
  whatsapp: 'Kurze Frage per WhatsApp',
};
