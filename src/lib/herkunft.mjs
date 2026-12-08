// Herkunftskategorie für die Seitenzählung (Auftrag Herkunft, 08.12.2026).
// Die Zuordnung läuft im Browser: an den Server geht nur die Kategorie aus der festen Liste,
// nie die Adresse der vorherigen Seite oder der utm-Wert. Der Server nimmt nur Werte aus QUELLEN an.

export const QUELLEN = ['chatgpt', 'perplexity', 'gemini', 'copilot', 'claude', 'google', 'suche-sonstige', 'social', 'intern', 'direkt', 'sonstige'];
export const KI_QUELLEN = ['chatgpt', 'perplexity', 'gemini', 'copilot', 'claude'];
// Für Zeilen aus der Zeit vor der Herkunftsmessung und für Aufrufe aus alten, noch zwischengespeicherten Seiten.
export const QUELLE_UNBEKANNT = 'unbekannt';

export const QUELLEN_NAMEN = {
  chatgpt: 'ChatGPT',
  perplexity: 'Perplexity',
  gemini: 'Gemini',
  copilot: 'Copilot',
  claude: 'Claude',
  google: 'Google (Suche)',
  'suche-sonstige': 'Andere Suchmaschinen',
  social: 'Soziale Netzwerke',
  intern: 'Von einer anderen Seite dieser Website',
  direkt: 'Direkt (ohne erkennbare Herkunft)',
  sonstige: 'Sonstige Websites',
  unbekannt: 'Unbekannt (vor Beginn der Herkunftsmessung)',
};

// Bestimmt die Kategorie aus utm_source (Vorrang) oder dem Referrer.
// Bewusst ohne Bezug auf den Rest dieser Datei geschrieben: Die Funktion wird als Text in die Seite
// eingesetzt (Einwilligung.astro) und läuft dort im Browser.
export function herkunftBestimmen(utm, referrer, eigenerHost) {
  var REGELN = [
    ['chatgpt', ['chatgpt.com', 'chat.openai.com', 'openai.com']],
    ['perplexity', ['perplexity.ai']],
    ['gemini', ['gemini.google.com', 'bard.google.com']],
    ['copilot', ['copilot.microsoft.com', 'copilot.com']],
    ['claude', ['claude.ai']],
    ['suche-sonstige', ['bing.com', 'duckduckgo.com', 'ecosia.org', 'startpage.com']],
    ['social', ['linkedin.com', 'instagram.com', 'facebook.com', 'youtube.com']],
  ];
  // utm_source ohne Domainendung, z. B. „chatgpt“ oder „linkedin“.
  var NAMEN = {
    chatgpt: 'chatgpt', openai: 'chatgpt', perplexity: 'perplexity', gemini: 'gemini', bard: 'gemini',
    copilot: 'copilot', claude: 'claude', google: 'google', bing: 'suche-sonstige', duckduckgo: 'suche-sonstige',
    ecosia: 'suche-sonstige', startpage: 'suche-sonstige', linkedin: 'social', instagram: 'social',
    facebook: 'social', youtube: 'social',
  };
  function host(v) {
    var s = String(v || '').trim().toLowerCase();
    if (!s) return '';
    s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//, '').split(/[\/?#:@\s]/)[0];
    return s.replace(/^www\./, '').replace(/\.$/, '');
  }
  function passt(h, d) {
    return h === d || (h.length > d.length && h.slice(-(d.length + 1)) === '.' + d);
  }
  function zuordnen(h) {
    for (var i = 0; i < REGELN.length; i++) {
      for (var j = 0; j < REGELN[i][1].length; j++) if (passt(h, REGELN[i][1][j])) return REGELN[i][0];
    }
    if (/(^|\.)google\.[a-z]{2,3}(\.[a-z]{2})?$/.test(h)) return 'google';
    return null;
  }
  var eigen = host(eigenerHost);
  function istEigen(h) {
    return !!h && (h === 'zahnarzt-versicherungen' || passt(h, 'zahnarzt-versicherungen.de') || (!!eigen && passt(h, eigen)));
  }

  var u = host(utm);
  if (u) {
    if (istEigen(u)) return 'intern';
    var k = zuordnen(u);
    if (k) return k;
    if (u.indexOf('.') === -1 && Object.prototype.hasOwnProperty.call(NAMEN, u)) return NAMEN[u];
    return 'sonstige';
  }
  var r = host(referrer);
  if (!r) return 'direkt';
  if (istEigen(r)) return 'intern';
  return zuordnen(r) || 'sonstige';
}

// Für den Server: nur Werte aus der festen Liste, alles andere wird „sonstige“. Fehlt das Feld ganz, „unbekannt“.
export function sauberQuelle(q) {
  if (q === undefined || q === null) return QUELLE_UNBEKANNT;
  return QUELLEN.indexOf(q) !== -1 ? q : 'sonstige';
}
