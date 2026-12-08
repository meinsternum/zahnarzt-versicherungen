// Tests Herkunftskategorie der Seitenzählung (Auftrag Herkunft, 08.12.2026). Aufruf: npm run statistik:test
import test from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs/promises';
import { herkunftBestimmen, sauberQuelle, QUELLEN } from '../src/lib/herkunft.mjs';

const H = 'zahnarzt-versicherungen.de';
const k = (utm, ref, host = H) => herkunftBestimmen(utm, ref, host);

test('utm_source hat Vorrang', () => {
  assert.equal(k('chatgpt.com', 'https://www.google.de/'), 'chatgpt');
  assert.equal(k('chatgpt', ''), 'chatgpt');
  assert.equal(k('perplexity', ''), 'perplexity');
  assert.equal(k('linkedin', ''), 'social');
  assert.equal(k('newsletter', 'https://www.google.de/'), 'sonstige');
  // eigene Termin-Links tragen utm_source=zahnarzt-versicherungen
  assert.equal(k('zahnarzt-versicherungen', 'https://zahnarzt-versicherungen.de/ratgeber/x'), 'intern');
});

test('Referrer-Zuordnung nach fester Liste', () => {
  const faelle = {
    'https://chatgpt.com/': 'chatgpt', 'https://chat.openai.com/c/1': 'chatgpt', 'https://www.perplexity.ai/search?q=x': 'perplexity',
    'https://gemini.google.com/app': 'gemini', 'https://copilot.microsoft.com/': 'copilot', 'https://claude.ai/chat/1': 'claude',
    'https://www.google.de/': 'google', 'https://www.google.com/': 'google', 'https://www.google.co.uk/': 'google',
    'https://www.bing.com/': 'suche-sonstige', 'https://duckduckgo.com/': 'suche-sonstige', 'https://www.ecosia.org/': 'suche-sonstige',
    'https://www.linkedin.com/feed/': 'social', 'https://lnkd.in/x': 'sonstige', 'https://m.facebook.com/': 'social', 'https://www.youtube.com/': 'social',
    'https://zahnarzt-versicherungen.de/': 'intern', 'https://www.zahnarzt-versicherungen.de/termin': 'intern',
    'https://beispiel.de/': 'sonstige', 'https://notgoogle.com/': 'sonstige', 'https://chatgpt.com.evil.example/': 'sonstige', '': 'direkt',
  };
  for (const [ref, erwartet] of Object.entries(faelle)) assert.equal(k(null, ref), erwartet, ref);
  assert.equal(k(null, 'https://deploy-preview-51--zv.netlify.app/a', 'deploy-preview-51--zv.netlify.app'), 'intern');
  assert.equal(k(null, 'HTTPS://WWW.PERPLEXITY.AI/'), 'perplexity');
});

test('Funktion läuft auch als eingesetzter Text (wie im Browser)', () => {
  const f = new Function(`var zvHerkunft = ${herkunftBestimmen.toString()}; return zvHerkunft;`)();
  assert.equal(f('chatgpt.com', '', H), 'chatgpt');
  assert.equal(f(null, '', H), 'direkt');
});

test('Server nimmt nur Werte aus der Liste', () => {
  for (const q of QUELLEN) assert.equal(sauberQuelle(q), q);
  assert.equal(sauberQuelle('https://chatgpt.com/'), 'sonstige');
  assert.equal(sauberQuelle('unbekannt'), 'sonstige');
  assert.equal(sauberQuelle({}), 'sonstige');
  assert.equal(sauberQuelle(undefined), 'unbekannt');
});

test('Zählfunktion speichert nur Tag, Pfad, Kategorie, Anzahl', async () => {
  process.env.DATA_DIR = await fs.mkdtemp(path.join(os.tmpdir(), 'zv-stat-'));
  const { default: zaehlen } = await import('../netlify/functions/zaehlen.mjs');
  const senden = (body, ua = 'Mozilla/5.0 Firefox/130') =>
    zaehlen(new Request('http://localhost/fn/zaehlen', { method: 'POST', headers: { 'user-agent': ua }, body: JSON.stringify(body) }));
  await senden({ pfad: '/ratgeber/a', quelle: 'chatgpt' });
  await senden({ pfad: '/ratgeber/a', quelle: 'chatgpt' });
  await senden({ pfad: '/ratgeber/a', quelle: 'https://evil.example/?x=1' });
  await senden({ pfad: '/ratgeber/a' });
  await senden({ pfad: '/ratgeber/a', quelle: 'chatgpt' }, 'GPTBot/1.0');
  const rows = JSON.parse(await fs.readFile(path.join(process.env.DATA_DIR, 'seitenaufrufe.json'), 'utf8'));
  for (const r of rows) assert.deepEqual(Object.keys(r).sort(), ['anzahl', 'pfad', 'quelle', 'tag']);
  const n = (q) => rows.find((r) => r.quelle === q)?.anzahl;
  assert.equal(n('chatgpt'), 2);
  assert.equal(n('sonstige'), 1);
  assert.equal(n('unbekannt'), 1);
  assert.ok(!JSON.stringify(rows).includes('evil'));
});

test('Auswertung: Quartale, KI-Summe, Filter', async () => {
  const { quartale, herkunftTabelle, seite } = await import('../netlify/functions/statistik.mjs');
  assert.deepEqual(quartale('2026-12-08'), { letztes: { name: 'Q3 2026', von: '2026-07-01', bis: '2026-09-30' }, vorquartal: { name: 'Q2 2026', von: '2026-04-01', bis: '2026-06-30' } });
  assert.deepEqual(quartale('2027-02-01').vorquartal, { name: 'Q3 2026', von: '2026-07-01', bis: '2026-09-30' });
  const rows = [
    { tag: '2026-12-01', pfad: '/a', quelle: 'chatgpt', anzahl: 3 },
    { tag: '2026-12-02', pfad: '/a', quelle: 'perplexity', anzahl: 2 },
    { tag: '2026-12-02', pfad: '/b', quelle: 'claude', anzahl: 5 },
    { tag: '2026-08-02', pfad: '/a', quelle: 'chatgpt', anzahl: 4 },
    { tag: '2026-05-02', pfad: '/a', quelle: 'chatgpt', anzahl: 2 },
    { tag: '2026-12-03', pfad: '/a', quelle: 'unbekannt', anzahl: 7 },
  ];
  const alle = herkunftTabelle(rows, '2026-12-08');
  assert.match(alle, /KI-Assistenten gesamt<\/td><td>10<\/td><td>4<\/td><td>2<\/td><td>\+100 %/);
  const nurA = herkunftTabelle(rows, '2026-12-08', '/a');
  assert.match(nurA, /KI-Assistenten gesamt<\/td><td>5<\/td>/);
  assert.match(nurA, /Untergrenze/);
  assert.match(seite(rows, '2026-12-08'), /Aufrufe nach Herkunft/);
});
