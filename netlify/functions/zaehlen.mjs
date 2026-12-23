// Seitenzählung: erhöht den Zähler für (heute, Seitenpfad, Herkunftskategorie). Antwortet immer leer mit 204.
// Gespeichert: Tag, Pfad, Kategorie aus fester Liste, Anzahl.
// Nicht gespeichert und nicht geloggt: IP, User-Agent, Referrer-Adresse, utm-Wert, Kennungen.
import { onNetlify } from '../lib/env.mjs';
import { markeAus } from '../lib/marke.mjs';
import { sauberQuelle } from '../../src/lib/herkunft.mjs';
import { statistikSpeicher, istBot, sauberPfad, tagBerlin, bremse, kleinerBody } from '../lib/statistik.mjs';

export const config = { path: '/fn/zaehlen' };

const LIVE = new Set(['zahnarzt-versicherungen.de', 'www.zahnarzt-versicherungen.de']);
const darf = bremse(600);
const leer = () => new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });

export default async function handler(req) {
  if (req.method !== 'POST') return new Response(null, { status: 405 });
  // Vorschau-Deploys (*.netlify.app) zählen nicht, damit Tests die Zahlen nicht verfälschen.
  if (onNetlify() && !LIVE.has(new URL(req.url).hostname)) return leer();
  if (istBot(req.headers.get('user-agent')) || req.headers.get('sec-gpc') === '1') return leer();
  const body = await kleinerBody(req, 300);
  const pfad = sauberPfad(body?.pfad);
  if (!pfad || !darf()) return leer();
  const quelle = sauberQuelle(body?.quelle);
  try {
    await statistikSpeicher().zaehlen(tagBerlin(), markeAus(req) ? `/${markeAus(req)}-de${pfad}` : pfad, quelle);
  } catch {
    console.error('zaehlen: Speichern fehlgeschlagen');
  }
  return leer();
}
