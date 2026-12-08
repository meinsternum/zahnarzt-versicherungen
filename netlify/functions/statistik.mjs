// Auswertung der Seitenzählung für Patrick: /fn/statistik, geschützt mit Passwort (Umgebungsvariable STATISTIK_PASSWORT).
// Zeigt je Seite: Aufrufe diese Woche (ab Montag), Aufrufe der letzten 30 Tage, dazu den Tagesverlauf.
// Dazu „Aufrufe nach Herkunft“: letzte 30 Tage, letztes Quartal und Vorquartal, Summe KI-Assistenten; Filter nach Seite (?pfad=).
import crypto from 'node:crypto';
import { statistikSpeicher, tagBerlin, sauberPfad } from '../lib/statistik.mjs';
import { QUELLEN, KI_QUELLEN, QUELLEN_NAMEN, QUELLE_UNBEKANNT } from '../../src/lib/herkunft.mjs';

export const config = { path: '/fn/statistik' };

const TAG = 86400000;
const html = (body, status = 200, extra = {}) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer', ...extra } });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const gleich = (a, b) => {
  const x = crypto.createHash('sha256').update(a).digest();
  const y = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(x, y);
};

function angemeldet(req) {
  const pw = process.env.STATISTIK_PASSWORT || '';
  const h = req.headers.get('authorization') || '';
  if (!h.startsWith('Basic ')) return false;
  const [, gesendet = ''] = Buffer.from(h.slice(6), 'base64').toString('utf8').split(/:(.*)/s);
  return gleich(gesendet, pw);
}

// Montag dieser Woche als JJJJ-MM-TT (deutsche Zeit).
function montag(heute) {
  const d = new Date(`${heute}T12:00:00Z`);
  const wt = (d.getUTCDay() + 6) % 7;
  return new Date(d.getTime() - wt * TAG).toISOString().slice(0, 10);
}

// Letztes abgeschlossenes Quartal und das Quartal davor, jeweils { name, von, bis } (JJJJ-MM-TT).
export function quartale(heute) {
  const j = Number(heute.slice(0, 4)), q = Math.floor((Number(heute.slice(5, 7)) - 1) / 3); // 0..3 = aktuelles Quartal
  const quartal = (jahr, idx) => {
    const y = jahr + Math.floor(idx / 4), i = ((idx % 4) + 4) % 4;
    const von = `${y}-${String(i * 3 + 1).padStart(2, '0')}-01`;
    const bisD = new Date(Date.UTC(y, i * 3 + 3, 0));
    return { name: `Q${i + 1} ${y}`, von, bis: bisD.toISOString().slice(0, 10) };
  };
  return { letztes: quartal(j, q - 1), vorquartal: quartal(j, q - 2) };
}

// Frühester Tag, den die Auswertung braucht (Beginn des Vorquartals).
export const ladenAb = (heute) => quartale(heute).vorquartal.von;

const veraenderung = (neu, alt) => (alt ? `${neu >= alt ? '+' : '−'}${Math.round((Math.abs(neu - alt) / alt) * 100)} %` : neu ? 'neu' : '–');

export function herkunftTabelle(rows, heute, pfad = '') {
  const ab30 = new Date(Date.parse(`${heute}T12:00:00Z`) - 29 * TAG).toISOString().slice(0, 10);
  const { letztes, vorquartal } = quartale(heute);
  const spalten = [
    (r) => r.tag >= ab30 && r.tag <= heute,
    (r) => r.tag >= letztes.von && r.tag <= letztes.bis,
    (r) => r.tag >= vorquartal.von && r.tag <= vorquartal.bis,
  ];
  const summe = new Map([...QUELLEN, QUELLE_UNBEKANNT].map((q) => [q, [0, 0, 0]]));
  for (const r of rows) {
    if (pfad && r.pfad !== pfad) continue;
    const q = summe.has(r.quelle) ? r.quelle : QUELLE_UNBEKANNT;
    spalten.forEach((f, i) => { if (f(r)) summe.get(q)[i] += r.anzahl; });
  }
  const plus = (liste) => liste.reduce((a, q) => a.map((x, i) => x + summe.get(q)[i]), [0, 0, 0]);
  const ki = plus(KI_QUELLEN);
  const gesamt = plus([...summe.keys()]);
  const zeile = (name, w, cls = '') => `<tr${cls ? ` class="${cls}"` : ''}><td>${name}</td><td>${w[0]}</td><td>${w[1]}</td><td>${w[2]}</td><td>${veraenderung(w[1], w[2])}</td></tr>`;
  const andere = QUELLEN.filter((q) => !KI_QUELLEN.includes(q));
  const zeilen = [
    zeile('KI-Assistenten gesamt', ki, 'ki'),
    ...KI_QUELLEN.map((q) => zeile(`&nbsp;&nbsp;davon ${esc(QUELLEN_NAMEN[q])}`, summe.get(q), 'unter')),
    ...andere.map((q) => zeile(esc(QUELLEN_NAMEN[q]), summe.get(q))),
    ...(summe.get(QUELLE_UNBEKANNT).some(Boolean) ? [zeile(esc(QUELLEN_NAMEN[QUELLE_UNBEKANNT]), summe.get(QUELLE_UNBEKANNT))] : []),
  ].join('');
  const pfade = [...new Set(rows.map((r) => r.pfad))].sort();
  const optionen = ['<option value="">Alle Seiten</option>', ...pfade.map((p) => `<option value="${esc(p)}"${p === pfad ? ' selected' : ''}>${esc(p)}</option>`)].join('');
  return `<h2 id="herkunft">Aufrufe nach Herkunft</h2>
<form method="get" action="#herkunft" class="filter"><label>Seite: <select name="pfad">${optionen}</select></label> <button type="submit">Anzeigen</button></form>
<table><thead><tr><th>Herkunft</th><th>Letzte 30 Tage</th><th>${letztes.name}</th><th>${vorquartal.name}</th><th>Veränderung</th></tr></thead><tbody>${zeilen}</tbody>
<tfoot><tr><td>Summe</td><td>${gesamt[0]}</td><td>${gesamt[1]}</td><td>${gesamt[2]}</td><td>${veraenderung(gesamt[1], gesamt[2])}</td></tr></tfoot></table>
<p class="hinweis">So sind die Zahlen zu lesen: Sie sind eine <strong>Untergrenze</strong>. Nicht jedes KI-Tool und nicht jede App gibt mit, woher ein Aufruf kommt; solche Aufrufe landen bei „Direkt“. Die Zuordnung erfolgt über den Link-Zusatz utm_source (Vorrang) oder die Adresse der vorherigen Seite, gespeichert wird nur die Kategorie. „Google (Suche)“ enthält auch Klicks aus den KI-Übersichten von Google, das lässt sich nicht trennen. Automatische Abrufe (Bots) werden nur grob herausgefiltert. Zählung der Herkunft seit 08.12.2026, ältere Aufrufe stehen bei „Unbekannt“. „Veränderung“ vergleicht ${letztes.name} mit ${vorquartal.name}.</p>`;
}

export function seite(rows, heute = tagBerlin(), pfad = '') {
  const ab30 = new Date(Date.parse(`${heute}T12:00:00Z`) - 29 * TAG).toISOString().slice(0, 10);
  const abWoche = montag(heute);
  const tage = Array.from({ length: 30 }, (_, i) => new Date(Date.parse(`${ab30}T12:00:00Z`) + i * TAG).toISOString().slice(0, 10));
  const proTag = Object.fromEntries(tage.map((t) => [t, 0]));
  const proSeite = new Map();
  for (const r of rows) {
    if (r.tag < ab30 || r.tag > heute) continue;
    proTag[r.tag] = (proTag[r.tag] || 0) + r.anzahl;
    const s = proSeite.get(r.pfad) || { woche: 0, monat: 0 };
    s.monat += r.anzahl;
    if (r.tag >= abWoche) s.woche += r.anzahl;
    proSeite.set(r.pfad, s);
  }
  const liste = [...proSeite].sort((a, b) => b[1].monat - a[1].monat || a[0].localeCompare(b[0]));
  const summe = liste.reduce((a, [, s]) => ({ woche: a.woche + s.woche, monat: a.monat + s.monat }), { woche: 0, monat: 0 });
  const max = Math.max(1, ...Object.values(proTag));
  const fmt = (t) => `${t.slice(8, 10)}.${t.slice(5, 7)}.`;
  const balken = tage
    .map((t) => `<div class="b" title="${fmt(t)}: ${proTag[t]}"><span style="height:${Math.round((proTag[t] / max) * 100)}%"></span><small>${t.slice(8, 10)}</small></div>`)
    .join('');
  const zeilen = liste.length
    ? liste.map(([p, s]) => `<tr><td><a href="${esc(p)}" target="_blank" rel="noopener">${esc(p)}</a></td><td>${s.woche}</td><td>${s.monat}</td></tr>`).join('')
    : '<tr><td colspan="3">Noch keine Aufrufe gezählt.</td></tr>';
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Seitenaufrufe</title>
<style>body{font:16px/1.5 system-ui,sans-serif;color:#25324a;margin:0;padding:1.5rem;max-width:60rem}h1{color:#39537c;font-size:1.5rem;margin:0 0 .25rem}p{margin:.25rem 0 1rem;color:#566479}
.v{display:grid;grid-template-columns:repeat(30,1fr);gap:3px;height:140px;align-items:end;margin:1rem 0 2rem}.b{height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center}.b span{display:block;width:100%;background:#31708f;border-radius:3px 3px 0 0;min-height:1px}.b small{font-size:.65rem;color:#566479}
h2{font-size:1.15rem;color:#39537c;margin:2rem 0 .5rem}table{border-collapse:collapse;width:100%}tr.ki td{font-weight:700;background:#eef3f8}tr.unter td{color:#566479}.hinweis{font-size:.9rem;margin-top:.75rem}.filter{margin:.5rem 0 1rem}select,button{font:inherit;padding:.2rem .4rem}th,td{text-align:left;padding:.45rem .6rem;border-bottom:1px solid #e1e6ee}th:not(:first-child),td:not(:first-child){text-align:right;white-space:nowrap}tfoot td{font-weight:700}a{color:#31708f}</style></head><body>
<h1>Seitenaufrufe zahnarzt-versicherungen.de</h1>
<p>Stand ${fmt(heute)}${heute.slice(0, 4)} · Woche ab Montag ${fmt(abWoche)} · gezählt werden nur Aufrufe (keine Personen, keine Klicks). Eigene Aufrufe ausschließen: auf der Website die Adresse mit <code>?nicht-zaehlen=an</code> einmal öffnen (zurück mit <code>?nicht-zaehlen=aus</code>).</p>
<h2>Verlauf letzte 30 Tage (alle Seiten)</h2>
<div class="v">${balken}</div>
<table><thead><tr><th>Seite</th><th>Diese Woche</th><th>Letzte 30 Tage</th></tr></thead><tbody>${zeilen}</tbody>
<tfoot><tr><td>Summe</td><td>${summe.woche}</td><td>${summe.monat}</td></tr></tfoot></table>
${herkunftTabelle(rows, heute, pfad)}</body></html>`;
}

export default async function handler(req) {
  if (!process.env.STATISTIK_PASSWORT) return html('<p>Auswertung ist noch nicht eingerichtet (Umgebungsvariable STATISTIK_PASSWORT fehlt).</p>', 503);
  if (!angemeldet(req)) return html('<p>Anmeldung nötig.</p>', 401, { 'WWW-Authenticate': 'Basic realm="Statistik", charset="UTF-8"' });
  const heute = tagBerlin();
  const ab30 = new Date(Date.parse(`${heute}T12:00:00Z`) - 29 * TAG).toISOString().slice(0, 10);
  const ab = ladenAb(heute) < ab30 ? ladenAb(heute) : ab30;
  const pfad = sauberPfad(new URL(req.url).searchParams.get('pfad') || '') || '';
  try {
    return html(seite(await statistikSpeicher().auswerten(ab), heute, pfad));
  } catch {
    return html('<p>Die Zahlen konnten gerade nicht geladen werden.</p>', 503);
  }
}
