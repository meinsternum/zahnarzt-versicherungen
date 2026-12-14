// Belegte Zeiten aus einem veröffentlichten Kalender (ICS-Link, nur lesend), z. B. Outlook.com.
// Der Link ist ein Geheimnis (wer ihn kennt, sieht den Kalender): Er steht nur in einer Umgebungsvariable
// und darf weder in Logs noch in Fehlermeldungen auftauchen. Fehler nennen deshalb nur die Person und den Grund.
import ICAL from 'ical.js';
import { zonedToUtc } from './tz.mjs';

const CACHE_MS = 5 * 60e3; // Outlook.com aktualisiert den Link selbst verzögert; öfter abrufen bringt nichts
const MAX_STALE_MS = 6 * 3600e3; // bei Abruffehler wird der letzte gute Stand höchstens so lange weiter genutzt
const MAX_BYTES = 8 * 1024 * 1024;
const TIMEOUT_MS = 8000;
const MAX_OCCURRENCES = 5000; // Schutz vor Endlosschleifen bei seltsamen Wiederholungsregeln

const cache = new Map(); // url -> { at, text }
export const clearIcsCache = () => cache.clear();

const pad = (n) => String(n).padStart(2, '0');

// ical.js-Zeit -> UTC-Millisekunden. Ganztägige und „schwebende“ Zeiten (ohne bekannte Zeitzone) gelten als Berlin.
function toMs(t) {
  const date = `${t.year}-${pad(t.month)}-${pad(t.day)}`;
  if (t.isDate) return zonedToUtc(date, '00:00');
  if (t.zone === ICAL.Timezone.localTimezone) return zonedToUtc(date, `${pad(t.hour)}:${pad(t.minute)}`) + (t.second || 0) * 1000;
  return t.toUnixTime() * 1000;
}

// Zählt der Termin als „belegt“? Abgesagt und „frei“ nicht, vorläufig schon (sicher statt großzügig).
function blocksTime(vevent) {
  const get = (name) => String(vevent.getFirstPropertyValue(name) ?? '').toUpperCase();
  if (get('status') === 'CANCELLED') return false;
  if (get('transp') === 'TRANSPARENT') return false;
  if (get('x-microsoft-cdo-busystatus') === 'FREE') return false;
  return true;
}

/**
 * Liest ICS-Text und liefert die belegten Zeiträume im Fenster [fromMs, toMs] als [{start, end}] in UTC-Millisekunden.
 * Berücksichtigt Wiederholungen, Ausnahmen, verschobene Einzeltermine, ganztägige Termine und Zeitzonen.
 */
export function parseBusy(icsText, fromMs, toMs_) {
  ICAL.TimezoneService.reset();
  const root = new ICAL.Component(ICAL.parse(icsText));
  for (const vtz of root.getAllSubcomponents('vtimezone')) ICAL.TimezoneService.register(vtz);

  const masters = new Map(); // uid -> ICAL.Event
  const exceptions = [];
  for (const vevent of root.getAllSubcomponents('vevent')) {
    const ev = new ICAL.Event(vevent);
    if (vevent.hasProperty('recurrence-id')) exceptions.push(ev);
    else masters.set(ev.uid, ev);
  }
  const standalone = [];
  for (const ex of exceptions) {
    const m = masters.get(ex.uid);
    if (m) m.relateException(ex);
    else standalone.push(ex); // Ausnahme ohne Serie (z. B. nur ein Einzeltermin exportiert): als normaler Termin behandeln
  }

  const busy = [];
  const add = (start, end) => {
    if (!(end > start)) end = start + 60e3; // Termine ohne Dauer blockieren wenigstens kurz
    if (end > fromMs && start < toMs_) busy.push({ start, end });
  };

  for (const ev of [...masters.values(), ...standalone]) {
    if (ev.isRecurring()) {
      const it = ev.iterator();
      for (let n = 0, next = it.next(); next && n < MAX_OCCURRENCES; n++, next = it.next()) {
        const d = ev.getOccurrenceDetails(next);
        const start = toMs(d.startDate);
        if (start > toMs_) break;
        if (!blocksTime(d.item.component)) continue;
        add(start, toMs(d.endDate));
      }
    } else if (blocksTime(ev.component)) {
      add(toMs(ev.startDate), toMs(ev.endDate));
    }
  }
  return busy;
}

async function download(url, fetchFn) {
  const res = await fetchFn(url, { signal: AbortSignal.timeout(TIMEOUT_MS), redirect: 'follow', headers: { accept: 'text/calendar, text/plain;q=0.8, */*;q=0.5' } });
  if (!res.ok) throw new Error(`http_${res.status}`);
  const len = Number(res.headers.get('content-length') || 0);
  if (len > MAX_BYTES) throw new Error('too_large');
  const chunks = [];
  let size = 0;
  for await (const chunk of res.body) {
    size += chunk.length;
    if (size > MAX_BYTES) throw new Error('too_large');
    chunks.push(chunk);
  }
  const text = Buffer.concat(chunks).toString('utf8');
  if (!text.includes('BEGIN:VCALENDAR')) throw new Error('not_ics');
  return text;
}

/**
 * Belegte Zeiten einer Person aus ihrem ICS-Link. Wirft bei Fehlern (Person wird dann nicht angeboten),
 * außer es gibt einen letzten guten Stand, der höchstens MAX_STALE_MS alt ist.
 */
export async function icsBusy(staff, fromMs, toMs_, { fetchFn = fetch, now = Date.now() } = {}) {
  if (!/^https:\/\//i.test(staff.icsUrl || '')) throw new Error(`ics_invalid_${staff.id}`);
  let entry = cache.get(staff.icsUrl);
  if (!entry || now - entry.at > CACHE_MS) {
    try {
      entry = { at: now, text: await download(staff.icsUrl, fetchFn) };
      cache.set(staff.icsUrl, entry);
    } catch (e) {
      // Nur Person und Grund melden, nie den Link (der Fehlertext von fetch kann die Adresse enthalten)
      const reason = /^(http_\d+|too_large|not_ics)$/.test(e?.message) ? e.message : e?.name === 'TimeoutError' ? 'timeout' : 'network';
      if (!entry || now - entry.at > MAX_STALE_MS) throw new Error(`ics_fetch_failed_${staff.id}: ${reason}`);
      console.error(`ICS nicht erreichbar, letzter Stand wird weiter genutzt: ${staff.id} (${reason})`);
    }
  }
  try {
    return parseBusy(entry.text, fromMs, toMs_);
  } catch {
    throw new Error(`ics_parse_failed_${staff.id}`);
  }
}
