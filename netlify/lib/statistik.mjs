// Seitenzählung und anonymes Einwilligungsprotokoll (Auftrag Tracking Start, 08.12.2026).
// Gespeichert wird nur, was hier steht: Zählung = Tag, Seitenpfad, Herkunftskategorie (feste Liste), Anzahl.
// Protokoll = Zeitpunkt, Aktion, Entscheidung je Kategorie, Textversionen.
// Keine IP-Adresse, kein User-Agent, keine Referrer-Adresse, kein utm-Wert, keine Kennung. Nichts davon wird geloggt.
import fs from 'node:fs/promises';
import path from 'node:path';
import { useSupabase, onNetlify, dataDir } from './env.mjs';
import { QUELLE_UNBEKANNT } from '../../src/lib/herkunft.mjs';

export const PROTOKOLL_AUFBEWAHRUNG_JAHRE = 3;
// Seitenzählung (nur zusammengefasste Zahlen ohne Personenbezug): zwei Jahre, reicht für Quartals- und Vorjahresvergleich.
export const ZAEHLUNG_AUFBEWAHRUNG_JAHRE = 2;

// Offensichtliche Crawler und Vorschau-Dienste. Die Kennung wird nur geprüft, nie gespeichert.
const BOT = /bot|crawl|spider|slurp|scrape|preview|fetch|monitor|lighthouse|pagespeed|headless|phantom|python|curl|wget|httpclient|java\/|go-http|axios|node-fetch|facebookexternalhit|whatsapp|telegram|discord|embedly|bingpreview|gptbot|perplexity|claude|anthropic|ccbot|bytespider|semrush|ahrefs|mj12|dataforseo|ubersuggest/i;
export const istBot = (ua) => !ua || BOT.test(ua);

// Nur Seitenpfade unserer Website: Kleinbuchstaben, Ziffern, Bindestrich, Schrägstrich.
export function sauberPfad(p) {
  if (typeof p !== 'string') return null;
  let s = p.trim().toLowerCase();
  if (s.length > 1 && s.endsWith('/')) s = s.slice(0, -1);
  if (!s.startsWith('/') || s.length > 160 || !/^\/[a-z0-9\-/]*$/.test(s) || s.includes('//')) return null;
  return s;
}

// Tag in deutscher Zeit, damit „heute“ in der Auswertung zu Patricks Kalender passt.
export const tagBerlin = (ms = Date.now()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date(ms));

const AKTIONEN = new Set(['alle', 'notwendige', 'auswahl', 'widerruf']);
const VERSION = /^[0-9]{4}-[0-9]{2}-[0-9]{2}[a-z0-9-]{0,10}$/;

export function sauberEinwilligung(b) {
  if (!b || typeof b !== 'object') return null;
  const { aktion, videos, statistik, dialog_version, datenschutz_version } = b;
  if (!AKTIONEN.has(aktion) || typeof videos !== 'boolean') return null;
  if (!(statistik === null || statistik === undefined || typeof statistik === 'boolean')) return null;
  if (!VERSION.test(String(dialog_version)) || !VERSION.test(String(datenschutz_version))) return null;
  return { aktion, videos, statistik: typeof statistik === 'boolean' ? statistik : null, dialog_version, datenschutz_version };
}

function supabase(url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_KEY) {
  const call = async (method, pfad, body, prefer = 'return=minimal') => {
    const res = await fetch(`${url}/rest/v1/${pfad}`, {
      method,
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: prefer },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw new Error(`supabase_${res.status}`);
    return res.status === 204 || prefer === 'return=minimal' ? null : res.json();
  };
  return {
    zaehlen: (tag, pfad, quelle) => call('POST', 'rpc/seitenaufruf_zaehlen', { p_tag: tag, p_pfad: pfad, p_quelle: quelle }),
    // Seitenweise lesen: Supabase liefert höchstens 1000 Zeilen je Abfrage.
    auswerten: async (abTag) => {
      const alle = [];
      for (let von = 0; ; von += 1000) {
        const teil = await call('GET', `seitenaufrufe?tag=gte.${abTag}&select=tag,pfad,quelle,anzahl&order=tag,pfad,quelle&limit=1000&offset=${von}`, null, 'count=none');
        alle.push(...teil);
        if (teil.length < 1000) return alle;
      }
    },
    zaehlungLoeschenVor: (tag) => call('DELETE', `seitenaufrufe?tag=lt.${tag}`),
    protokollieren: (zeile) => call('POST', 'einwilligungsprotokoll', zeile),
    protokollLoeschenVor: (iso) => call('DELETE', `einwilligungsprotokoll?zeitpunkt=lt.${encodeURIComponent(iso)}`),
  };
}

// Lokal (ohne Supabase): JSON-Dateien in .data/, damit sich alles ohne Konto ausprobieren lässt.
function dateien(dir = dataDir()) {
  const lesen = async (n) => { try { return JSON.parse(await fs.readFile(path.join(dir, n), 'utf8')); } catch { return []; } };
  const schreiben = async (n, rows) => { await fs.mkdir(dir, { recursive: true }); await fs.writeFile(path.join(dir, n), JSON.stringify(rows, null, 2)); };
  let kette = Promise.resolve();
  const nacheinander = (fn) => (kette = kette.then(fn, fn));
  return {
    zaehlen: (tag, pfad, quelle) => nacheinander(async () => {
      const rows = await lesen('seitenaufrufe.json');
      const r = rows.find((x) => x.tag === tag && x.pfad === pfad && (x.quelle || QUELLE_UNBEKANNT) === quelle);
      if (r) r.anzahl += 1; else rows.push({ tag, pfad, quelle, anzahl: 1 });
      await schreiben('seitenaufrufe.json', rows);
    }),
    auswerten: async (abTag) => (await lesen('seitenaufrufe.json')).filter((r) => r.tag >= abTag).map((r) => ({ quelle: QUELLE_UNBEKANNT, ...r })),
    zaehlungLoeschenVor: (tag) => nacheinander(async () => {
      const rows = await lesen('seitenaufrufe.json');
      await schreiben('seitenaufrufe.json', rows.filter((r) => r.tag >= tag));
    }),
    protokollieren: (zeile) => nacheinander(async () => {
      const rows = await lesen('einwilligungsprotokoll.json');
      rows.push({ zeitpunkt: new Date().toISOString(), ...zeile });
      await schreiben('einwilligungsprotokoll.json', rows);
    }),
    protokollLoeschenVor: (iso) => nacheinander(async () => {
      const rows = await lesen('einwilligungsprotokoll.json');
      await schreiben('einwilligungsprotokoll.json', rows.filter((r) => r.zeitpunkt >= iso));
    }),
  };
}

let speicher;
export function statistikSpeicher() {
  if (!speicher) {
    if (useSupabase()) speicher = supabase();
    else if (onNetlify()) throw new Error('SUPABASE_URL und SUPABASE_SERVICE_KEY fehlen');
    else speicher = dateien();
  }
  return speicher;
}
export const setzeStatistikSpeicher = (s) => (speicher = s);

export async function alteZaehlungLoeschen(now = Date.now()) {
  const grenze = new Date(now);
  grenze.setUTCFullYear(grenze.getUTCFullYear() - ZAEHLUNG_AUFBEWAHRUNG_JAHRE);
  await statistikSpeicher().zaehlungLoeschenVor(tagBerlin(grenze.getTime()));
}

export async function altesProtokollLoeschen(now = Date.now()) {
  const grenze = new Date(now);
  grenze.setUTCFullYear(grenze.getUTCFullYear() - PROTOKOLL_AUFBEWAHRUNG_JAHRE);
  await statistikSpeicher().protokollLoeschenVor(grenze.toISOString());
}

// Einfache Bremse je Funktionsinstanz (ohne IP): höchstens so viele Schreibvorgänge pro Minute.
export function bremse(max) {
  let fenster = 0, anzahl = 0;
  return () => {
    const jetzt = Math.floor(Date.now() / 60000);
    if (jetzt !== fenster) { fenster = jetzt; anzahl = 0; }
    anzahl += 1;
    return anzahl <= max;
  };
}

// Body lesen mit harter Größengrenze, ohne Fehlermeldungen mit Inhalt.
export async function kleinerBody(req, max = 400) {
  const len = Number(req.headers.get('content-length') || 0);
  if (len > max) return null;
  const text = await req.text();
  if (text.length > max) return null;
  try { return JSON.parse(text); } catch { return null; }
}
