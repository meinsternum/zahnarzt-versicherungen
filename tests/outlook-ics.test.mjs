import test from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs/promises';
import { staff as liveStaff, settings } from '../netlify/lib/config.mjs';
import { zonedToUtc } from '../netlify/lib/tz.mjs';
import { fileStore } from '../netlify/lib/store.mjs';
import { demoCalendar, withIcs } from '../netlify/lib/calendar.mjs';
import { parseBusy, icsBusy, clearIcsCache } from '../netlify/lib/ics-busy.mjs';
import { buildInvitationIcs } from '../netlify/lib/mail.mjs';
import { createBooking, cancelBooking, rescheduleBooking, listSlots } from '../netlify/lib/booking.mjs';

const SECRET_URL = 'https://outlook.live.com/owa/calendar/GEHEIM-1234/GEHEIM-5678/reachcalendar.ics';
const ics = (...lines) => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Test//DE', ...lines, 'END:VCALENDAR'].join('\r\n');
const VTZ = [
  'BEGIN:VTIMEZONE',
  'TZID:W. Europe Standard Time',
  'BEGIN:STANDARD',
  'DTSTART:16010101T030000',
  'TZOFFSETFROM:+0200',
  'TZOFFSETTO:+0100',
  'RRULE:FREQ=YEARLY;INTERVAL=1;BYDAY=-1SU;BYMONTH=10',
  'END:STANDARD',
  'BEGIN:DAYLIGHT',
  'DTSTART:16010101T020000',
  'TZOFFSETFROM:+0100',
  'TZOFFSETTO:+0200',
  'RRULE:FREQ=YEARLY;INTERVAL=1;BYDAY=-1SU;BYMONTH=3',
  'END:DAYLIGHT',
  'END:VTIMEZONE',
];
const ev = (...lines) => ['BEGIN:VEVENT', ...lines, 'END:VEVENT'];
const iso = (a) => a.map((b) => [new Date(b.start).toISOString(), new Date(b.end).toISOString()]);
const WIDE = [Date.UTC(2026, 0, 1), Date.UTC(2027, 11, 31)];

test('ICS: Zeitzone aus Outlook (mit Definition), Sommer- und Winterzeit', () => {
  const text = ics(
    ...VTZ,
    ...ev('UID:w', 'DTSTART;TZID=W. Europe Standard Time:20261215T100000', 'DTEND;TZID=W. Europe Standard Time:20261215T113000'),
    ...ev('UID:s', 'DTSTART;TZID=W. Europe Standard Time:20260630T100000', 'DTEND;TZID=W. Europe Standard Time:20260630T110000'),
  );
  assert.deepEqual(iso(parseBusy(text, ...WIDE)).sort(), [
    ['2026-06-30T08:00:00.000Z', '2026-06-30T09:00:00.000Z'],
    ['2026-12-15T09:00:00.000Z', '2026-12-15T10:30:00.000Z'],
  ]);
});

test('ICS: UTC-Zeit, unbekannte Zeitzone und Zeit ohne Zone gelten sinnvoll', () => {
  const text = ics(
    ...ev('UID:a', 'DTSTART:20261215T090000Z', 'DTEND:20261215T100000Z'),
    ...ev('UID:b', 'DTSTART;TZID=Mondzeit:20261216T100000', 'DTEND;TZID=Mondzeit:20261216T110000'), // unbekannt: Berlin
    ...ev('UID:c', 'DTSTART:20261217T100000', 'DTEND:20261217T110000'), // schwebend: Berlin
  );
  assert.deepEqual(iso(parseBusy(text, ...WIDE)).sort(), [
    ['2026-12-15T09:00:00.000Z', '2026-12-15T10:00:00.000Z'],
    ['2026-12-16T09:00:00.000Z', '2026-12-16T10:00:00.000Z'],
    ['2026-12-17T09:00:00.000Z', '2026-12-17T10:00:00.000Z'],
  ]);
});

test('ICS: Zeitumstellung (30.03.2026 und 26.10.2026)', () => {
  const text = ics(
    ...VTZ,
    ...ev('UID:a', 'DTSTART;TZID=W. Europe Standard Time:20260330T100000', 'DTEND;TZID=W. Europe Standard Time:20260330T110000'),
    ...ev('UID:b', 'DTSTART;TZID=W. Europe Standard Time:20261026T100000', 'DTEND;TZID=W. Europe Standard Time:20261026T110000'),
  );
  assert.deepEqual(iso(parseBusy(text, ...WIDE)).sort(), [
    ['2026-03-30T08:00:00.000Z', '2026-03-30T09:00:00.000Z'],
    ['2026-10-26T09:00:00.000Z', '2026-10-26T10:00:00.000Z'],
  ]);
});

test('ICS: Wiederholung mit Ausnahme (EXDATE) und verschobenem Einzeltermin', () => {
  const text = ics(
    ...VTZ,
    ...ev(
      'UID:serie',
      'DTSTART;TZID=W. Europe Standard Time:20261207T140000',
      'DTEND;TZID=W. Europe Standard Time:20261207T150000',
      'RRULE:FREQ=WEEKLY;COUNT=4;BYDAY=MO',
      'EXDATE;TZID=W. Europe Standard Time:20261214T140000',
    ),
    // der Termin vom 21.12. wurde auf den 22.12., 16 Uhr verschoben
    ...ev(
      'UID:serie',
      'RECURRENCE-ID;TZID=W. Europe Standard Time:20261221T140000',
      'DTSTART;TZID=W. Europe Standard Time:20261222T160000',
      'DTEND;TZID=W. Europe Standard Time:20261222T170000',
    ),
  );
  assert.deepEqual(iso(parseBusy(text, ...WIDE)).sort(), [
    ['2026-12-07T13:00:00.000Z', '2026-12-07T14:00:00.000Z'],
    ['2026-12-22T15:00:00.000Z', '2026-12-22T16:00:00.000Z'],
    ['2026-12-28T13:00:00.000Z', '2026-12-28T14:00:00.000Z'],
  ]);
});

test('ICS: einzelne Ausnahme einer Serie als abgesagt blockiert nicht', () => {
  const text = ics(
    ...ev('UID:serie', 'DTSTART:20261207T130000Z', 'DTEND:20261207T140000Z', 'RRULE:FREQ=WEEKLY;COUNT=3'),
    ...ev('UID:serie', 'RECURRENCE-ID:20261214T130000Z', 'DTSTART:20261214T130000Z', 'DTEND:20261214T140000Z', 'STATUS:CANCELLED'),
  );
  assert.deepEqual(iso(parseBusy(text, ...WIDE)).sort(), [
    ['2026-12-07T13:00:00.000Z', '2026-12-07T14:00:00.000Z'],
    ['2026-12-21T13:00:00.000Z', '2026-12-21T14:00:00.000Z'],
  ]);
});

test('ICS: abgesagt und „frei“ blockieren nicht, vorläufig und „außer Haus“ schon', () => {
  const t = (n, ...extra) => ev(`UID:${n}`, 'DTSTART:20261215T090000Z', 'DTEND:20261215T100000Z', ...extra);
  assert.equal(parseBusy(ics(...t('a', 'STATUS:CANCELLED')), ...WIDE).length, 0);
  assert.equal(parseBusy(ics(...t('b', 'TRANSP:TRANSPARENT')), ...WIDE).length, 0);
  assert.equal(parseBusy(ics(...t('c', 'X-MICROSOFT-CDO-BUSYSTATUS:FREE')), ...WIDE).length, 0);
  assert.equal(parseBusy(ics(...t('d', 'STATUS:TENTATIVE', 'X-MICROSOFT-CDO-BUSYSTATUS:TENTATIVE')), ...WIDE).length, 1);
  assert.equal(parseBusy(ics(...t('e', 'X-MICROSOFT-CDO-BUSYSTATUS:OOF')), ...WIDE).length, 1);
  assert.equal(parseBusy(ics(...t('f', 'X-MICROSOFT-CDO-BUSYSTATUS:BUSY')), ...WIDE).length, 1);
});

test('ICS: ganztägige Termine blockieren den ganzen Tag (Berlin)', () => {
  const text = ics(...ev('UID:u', 'DTSTART;VALUE=DATE:20261224', 'DTEND;VALUE=DATE:20261226'));
  assert.deepEqual(iso(parseBusy(text, ...WIDE)), [[new Date(zonedToUtc('2026-12-24', '00:00')).toISOString(), new Date(zonedToUtc('2026-12-26', '00:00')).toISOString()]]);
});

test('ICS: nur Termine im gefragten Fenster', () => {
  const text = ics(...ev('UID:a', 'DTSTART:20261215T090000Z', 'DTEND:20261215T100000Z'), ...ev('UID:b', 'DTSTART:20270215T090000Z', 'DTEND:20270215T100000Z'));
  assert.equal(parseBusy(text, Date.UTC(2026, 11, 1), Date.UTC(2026, 11, 31)).length, 1);
  assert.equal(parseBusy(text, Date.UTC(2026, 0, 1), Date.UTC(2026, 0, 31)).length, 0);
});

test('ICS: endlose Serie wird begrenzt und bleibt schnell', () => {
  const text = ics(...ev('UID:a', 'DTSTART:20200101T090000Z', 'DTEND:20200101T100000Z', 'RRULE:FREQ=DAILY'));
  const t0 = Date.now();
  const busy = parseBusy(text, Date.UTC(2026, 11, 1), Date.UTC(2026, 11, 8));
  assert.ok(Date.now() - t0 < 5000);
  assert.ok(busy.length >= 1 && busy.length <= 8);
});

// ---- Abruf, Zwischenspeicher, Fehler ----
const person = { id: 'alexios', icsUrl: SECRET_URL };
const okFetch = (text, counter) => async () => {
  if (counter) counter.n++;
  return new Response(text, { status: 200, headers: { 'content-type': 'text/calendar' } });
};
const BUSY_TEXT = ics(...ev('UID:a', 'DTSTART:20261215T090000Z', 'DTEND:20261215T100000Z'));

test('Abruf: Zwischenspeicher, nur ein Abruf innerhalb von 5 Minuten', async () => {
  clearIcsCache();
  const c = { n: 0 };
  const t = Date.UTC(2026, 11, 14, 9);
  await icsBusy(person, ...WIDE, { fetchFn: okFetch(BUSY_TEXT, c), now: t });
  await icsBusy(person, ...WIDE, { fetchFn: okFetch(BUSY_TEXT, c), now: t + 4 * 60e3 });
  assert.equal(c.n, 1);
  await icsBusy(person, ...WIDE, { fetchFn: okFetch(BUSY_TEXT, c), now: t + 6 * 60e3 });
  assert.equal(c.n, 2);
});

test('Abruf: Fehler beim ersten Abruf wirft, ohne den Link zu nennen', async () => {
  clearIcsCache();
  const boom = async () => {
    throw Object.assign(new TypeError(`fetch failed for ${SECRET_URL}`), { cause: new Error(SECRET_URL) });
  };
  await assert.rejects(icsBusy(person, ...WIDE, { fetchFn: boom }), (e) => {
    assert.match(e.message, /^ics_fetch_failed_alexios: network$/);
    assert.ok(!e.message.includes('GEHEIM') && !String(e.stack).includes('GEHEIM'));
    return true;
  });
  for (const [label, fn, reason] of [
    ['404', async () => new Response('x', { status: 404 }), 'http_404'],
    ['keine ICS-Datei', async () => new Response('<html>Anmelden</html>', { status: 200 }), 'not_ics'],
    ['zu groß', async () => new Response('x', { status: 200, headers: { 'content-length': String(50 * 1024 * 1024) } }), 'too_large'],
  ]) {
    clearIcsCache();
    await assert.rejects(icsBusy(person, ...WIDE, { fetchFn: fn }), new RegExp(`ics_fetch_failed_alexios: ${reason}`), label);
  }
  await assert.rejects(icsBusy({ id: 'x', icsUrl: 'http://unsicher.example/kalender.ics' }, ...WIDE, { fetchFn: okFetch(BUSY_TEXT) }), /ics_invalid_x/);
});

test('Abruf: bei Fehler gilt der letzte gute Stand bis 6 Stunden, danach nicht mehr', async () => {
  clearIcsCache();
  const t = Date.UTC(2026, 11, 14, 9);
  await icsBusy(person, ...WIDE, { fetchFn: okFetch(BUSY_TEXT), now: t });
  const fail = async () => new Response('x', { status: 503 });
  const logged = [];
  const orig = console.error;
  console.error = (...a) => logged.push(a.join(' '));
  try {
    const busy = await icsBusy(person, ...WIDE, { fetchFn: fail, now: t + 30 * 60e3 });
    assert.equal(busy.length, 1, 'alter Stand wird weiter genutzt');
    await assert.rejects(icsBusy(person, ...WIDE, { fetchFn: fail, now: t + 7 * 3600e3 }), /ics_fetch_failed_alexios: http_503/);
  } finally {
    console.error = orig;
  }
  assert.ok(logged.length >= 1 && logged.every((l) => !l.includes('GEHEIM')), 'kein Link im Log');
});

// ---- Zusammenspiel mit Slots und Buchung ----
const wk = (a, b) => ({ 1: [[a, b]], 2: [[a, b]], 3: [[a, b]], 4: [[a, b]], 5: [[a, b]] });
const realStaff = liveStaff.map((s) => ({ ...s }));
const realSettings = { minNoticeHours: settings.minNoticeHours, bufferMinutes: settings.bufferMinutes };
const NOW = zonedToUtc('2026-12-14', '16:00'); // Montag
const testStaff = [
  { id: 'patrick', name: 'Patrick', types: ['erstgespraech'], email: 'patrick@example.invalid', calendarId: 'patrick@example.invalid', hours: wk('09:00', '17:00') },
  { id: 'alexios', name: 'Alexios', types: ['erstgespraech'], email: 'alexios@example.invalid', calendarId: 'alexios@example.invalid', hours: wk('09:00', '17:00'), icsUrl: SECRET_URL, inviteEmail: 'alexios.test@example.invalid' },
];
test.before(() => {
  liveStaff.splice(0, liveStaff.length, ...testStaff);
  settings.minNoticeHours = 12;
  settings.bufferMinutes = 0;
});
test.after(() => {
  liveStaff.splice(0, liveStaff.length, ...realStaff);
  settings.minNoticeHours = realSettings.minNoticeHours;
  settings.bufferMinutes = realSettings.bufferMinutes;
});

async function setup(icsText = BUSY_TEXT, { failIcs = false } = {}) {
  clearIcsCache();
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'outlook-'));
  const outbox = [];
  const events = [];
  const base = {
    ...demoCalendar(),
    async freeBusy() {
      return []; // Google-Seite: nichts belegt, damit nur ICS und eigene Buchungen zählen
    },
    async createEvent(s, e) {
      events.push(['create', s.id, e]);
      return { eventId: `ev${events.length}` };
    },
    async updateEvent(s, id) {
      events.push(['update', id]);
    },
    async deleteEvent(s, id) {
      events.push(['delete', id]);
    },
  };
  const fetchFn = failIcs ? async () => new Response('x', { status: 500 }) : okFetch(icsText);
  const calendar = withIcs(base, { fetchFn, now: NOW });
  return { deps: { store: fileStore(dir), calendar, mailer: { send: async (m) => outbox.push(m) } }, outbox, events };
}

const start = (date, time) => zonedToUtc(date, time);
const input = (startMs, extra = {}) => ({ type: 'erstgespraech', staff: 'alexios', start: new Date(startMs).toISOString(), name: 'Dr. Anna Beispiel', email: 'anna@example.com', phone: '0170 1234567', note: 'Meine Frage zur BU, bitte vertraulich', consent: true, ...extra });

test('Slots: belegte Zeit aus dem ICS blockiert Alexios, Patrick bleibt frei', async () => {
  // ICS: Dienstag 15.12.2026, 10:00 bis 11:00 Berlin = 09:00 bis 10:00 UTC
  const { deps } = await setup();
  const res = await listSlots(deps, { typeId: 'erstgespraech', staffId: 'any', fromDate: '2026-12-15', days: 1, now: NOW });
  const at10 = res.days[0].slots.find((s) => s.time === '09:00'); // 09:00 bis 10:30 überschneidet 10:00 bis 11:00
  assert.deepEqual(at10.staffIds, ['patrick']);
  const at1130 = res.days[0].slots.find((s) => s.time === '11:00');
  assert.deepEqual(at1130.staffIds.sort(), ['alexios', 'patrick']);
});

test('Slots: ICS nicht erreichbar, Alexios wird nicht angeboten, Patrick schon', async () => {
  const { deps } = await setup(BUSY_TEXT, { failIcs: true });
  const logged = [];
  const orig = console.error;
  console.error = (...a) => logged.push(a.join(' '));
  try {
    const res = await listSlots(deps, { typeId: 'erstgespraech', staffId: 'any', fromDate: '2026-12-15', days: 1, now: NOW });
    assert.ok(res.days[0].slots.every((s) => s.staffIds.join() === 'patrick'));
  } finally {
    console.error = orig;
  }
  assert.ok(logged.some((l) => l.includes('alexios')) && logged.every((l) => !l.includes('GEHEIM')));
});

test('Buchung bei Alexios: Einladung an die Outlook-Adresse, datensparsam', async () => {
  const { deps, outbox, events } = await setup();
  const s = start('2026-12-15', '13:00');
  const r = await createBooking(deps, input(s), NOW);
  assert.equal(r.booking.staffId, 'alexios');
  assert.equal(events.filter((e) => e[0] === 'create').length, 1, 'Eintrag im meinsternum-Kalender bleibt');
  const inv = outbox.find((m) => m.to === 'alexios.test@example.invalid');
  assert.ok(inv, 'Einladung verschickt');
  assert.equal(inv.invitation.method, 'REQUEST');
  const c = inv.invitation.content.replace(/\r\n /g, ''); // gefaltete Zeilen wieder zusammenfügen
  assert.match(c, /METHOD:REQUEST/);
  assert.match(c, /ATTENDEE;[^\r\n]*mailto:alexios\.test@example\.invalid/);
  assert.match(c, /ORGANIZER;CN=meinsternum:mailto:hallo@meinsternum\.de/);
  assert.match(c, /DTSTART:20261215T120000Z/);
  assert.match(c, /Dr\. Anna Beispiel/);
  for (const secret of ['anna@example.com', '0170 1234567', 'Meine Frage', 'bitte vertraulich']) {
    assert.ok(!c.includes(secret) && !inv.text.includes(secret) && !inv.subject.includes(secret), `${secret} darf nicht in der Einladung stehen`);
  }
  // Kund*in und hallo@ bekommen weiterhin ihre Mails, ohne Einladung
  assert.ok(outbox.some((m) => m.to === 'anna@example.com' && !m.invitation));
  assert.ok(outbox.some((m) => m.to === 'hallo@meinsternum.de' && !m.invitation));
});

test('Buchung bei Patrick (ohne Einladungsadresse): keine Einladung', async () => {
  const { deps, outbox } = await setup();
  await createBooking(deps, input(start('2026-12-15', '13:00'), { staff: 'patrick' }), NOW);
  assert.ok(!outbox.some((m) => m.invitation));
});

test('Verlegen und Absagen: gleiche UID, SEQUENCE steigt, Absage als CANCEL', async () => {
  const { deps, outbox } = await setup();
  const r = await createBooking(deps, input(start('2026-12-15', '13:00')), NOW);
  const field = (content, name) => content.match(new RegExp(`^${name}:(.*)$`, 'm'))[1].trim();
  const first = outbox.find((m) => m.invitation).invitation.content;

  await new Promise((res) => setTimeout(res, 1100)); // SEQUENCE zählt Sekunden
  await rescheduleBooking(deps, r.token, new Date(start('2026-12-16', '13:00')).toISOString(), NOW);
  const invs = outbox.filter((m) => m.invitation);
  const moved = invs[1].invitation;
  assert.equal(moved.method, 'REQUEST');
  assert.equal(field(moved.content, 'UID'), field(first, 'UID'));
  assert.ok(Number(field(moved.content, 'SEQUENCE')) > Number(field(first, 'SEQUENCE')));
  assert.match(moved.content, /DTSTART:20261216T120000Z/);
  assert.match(invs[1].subject, /^Termin verschoben/);

  await new Promise((res) => setTimeout(res, 1100));
  await cancelBooking(deps, r.token, NOW);
  const cancel = outbox.filter((m) => m.invitation)[2].invitation;
  assert.equal(cancel.method, 'CANCEL');
  assert.match(cancel.content, /METHOD:CANCEL/);
  assert.match(cancel.content, /STATUS:CANCELLED/);
  assert.equal(field(cancel.content, 'UID'), field(first, 'UID'));
  assert.ok(Number(field(cancel.content, 'SEQUENCE')) > Number(field(moved.content, 'SEQUENCE')));
});

test('Fehler beim Versand der Einladung stoppt die Buchung nicht', async () => {
  const { deps } = await setup();
  deps.mailer = {
    send: async (m) => {
      if (m.invitation) throw Object.assign(new Error('smtp'), { code: 'ESOCKET' });
    },
  };
  const orig = console.error;
  console.error = () => {};
  try {
    const r = await createBooking(deps, input(start('2026-12-15', '13:00')), NOW);
    assert.equal(r.booking.staffId, 'alexios');
  } finally {
    console.error = orig;
  }
});

test('Doppelbuchung über das Tool bleibt auch ohne ICS-Eintrag verhindert', async () => {
  const { deps } = await setup();
  const s = start('2026-12-15', '13:00');
  await createBooking(deps, input(s), NOW);
  await assert.rejects(createBooking(deps, input(s, { email: 'berta@example.com' }), NOW), (e) => e.code === 'slot_unavailable');
});

test('Einladungsdatei: Zeilen höchstens 75 Zeichen, CRLF, Sonderzeichen maskiert', () => {
  const b = {
    id: 'abc',
    type_id: 'erstgespraech',
    staff_id: 'alexios',
    channel: 'online',
    start_at: '2026-12-15T12:00:00.000Z',
    end_at: '2026-12-15T13:30:00.000Z',
    name: 'Dr. med. Anna-Lena Beispiel-Mustermann, genannt "Lena"; Praxis für Zahnheilkunde und Implantologie',
    created_at: '2026-12-14T15:00:00.000Z',
  };
  const c = buildInvitationIcs(b, testStaff[1]);
  assert.ok(c.includes('\r\n') && !/[^\r]\n/.test(c));
  for (const line of c.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75, `zu lang: ${line}`);
  const unfolded = c.replace(/\r\n /g, '');
  assert.match(unfolded, /SUMMARY:Beratung \(Zoom\): Dr\. med\. Anna-Lena Beispiel-Mustermann\\, genannt "Lena"\\; Praxis/);
});
