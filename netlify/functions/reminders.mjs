import { getDeps } from '../lib/runtime.mjs';
import { runReminders, purgeOldBookings } from '../lib/booking.mjs';
import { altesProtokollLoeschen, alteZaehlungLoeschen } from '../lib/statistik.mjs';

// Läuft stündlich (Netlify Scheduled Function).
export const config = { schedule: '@hourly' };

export default async function handler() {
  const sent = await runReminders(getDeps());
  console.log(`Erinnerungen versendet: ${sent.length}`);
  const removed = await purgeOldBookings(getDeps());
  if (removed) console.log(`Alte Buchungen gelöscht: ${removed}`);
  // Einwilligungsprotokoll: Einträge älter als 3 Jahre löschen (Entscheidung Patrick, 08.12.2026).
  try {
    await altesProtokollLoeschen();
  } catch {
    console.error('Einwilligungsprotokoll: Löschen fehlgeschlagen');
  }
  // Seitenzählung: Tageszahlen älter als 2 Jahre löschen (Auftrag Herkunft, 08.12.2026).
  try {
    await alteZaehlungLoeschen();
  } catch {
    console.error('Seitenzählung: Löschen fehlgeschlagen');
  }
}
