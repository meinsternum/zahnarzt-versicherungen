// Anonymes Einwilligungsprotokoll: eine Zeile je Entscheidung im Dialog.
// Gespeichert: Zeitpunkt, Aktion, Entscheidung je Kategorie, Version von Dialog und Datenschutzerklärung.
// Keine IP, kein User-Agent, keine Kennung. Fällt das Protokoll aus, gilt die Entscheidung trotzdem im Browser.
import { statistikSpeicher, sauberEinwilligung, bremse, kleinerBody } from '../lib/statistik.mjs';

export const config = { path: '/fn/einwilligung' };

const darf = bremse(120);
const antwort = (status) => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });

export default async function handler(req) {
  if (req.method !== 'POST') return antwort(405);
  const zeile = sauberEinwilligung(await kleinerBody(req, 400));
  if (!zeile) return antwort(400);
  if (!darf()) return antwort(429);
  try {
    await statistikSpeicher().protokollieren(zeile);
  } catch {
    console.error('einwilligung: Speichern fehlgeschlagen');
    return antwort(503);
  }
  return antwort(204);
}
