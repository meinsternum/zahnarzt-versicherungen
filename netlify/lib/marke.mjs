// Zweite Website auf derselben Terminbuchung: meinsternum.de reicht /api und /fn per Netlify-Weiterleitung durch und
// setzt dabei den Header „X-Marke: meinsternum“. Der Wert steuert nur Links und Auswahl, er gibt keine Rechte.
// Ohne Header bleibt alles wie bisher (zahnarzt-versicherungen.de).
export const marken = {
  meinsternum: {
    // Adresse für Links in den Mails. Bis die Domain umgezogen ist: Adresse des Netlify-Entwurfs eintragen.
    // Fehlt die Variable, zeigen die Links wie bisher auf die Seite, über die gebucht wurde.
    get siteUrl() {
      return (process.env.MEINSTERNUM_URL || '').replace(/\/$/, '');
    },
    bookPath: '/online-buchen',
    // Auf dieser Website nicht buchbar (Entscheidung Patrick, 22.12.2026)
    ausgeblendet: ['alexios', 'fatma'],
  },
};
export const markeAus = (req) => {
  const m = String(req.headers.get('x-marke') || '').toLowerCase();
  return Object.hasOwn(marken, m) ? m : '';
};
// Die Marke steckt am Anfang des Tokens („ms_…“). So kennen auch Erinnerungen und spätere Mails die richtige Website,
// ohne neue Spalte in der Datenbank.
const KUERZEL = { meinsternum: 'ms_' };
export const tokenMitMarke = (token, marke) => (KUERZEL[marke] || '') + token;
export const markeVonToken = (token) => Object.keys(KUERZEL).find((m) => String(token || '').startsWith(KUERZEL[m])) || '';
export const ausgeblendet = (marke) => marken[marke]?.ausgeblendet || [];
