-- Seitenzählung und anonymes Einwilligungsprotokoll (Auftrag Tracking Start, 08.12.2026).
-- Zugriff nur über den Service-Key vom Server (Netlify Functions). RLS aktiv, bewusst keine Policies.
-- Keine Spalte für IP, User-Agent, Referrer-Adresse, utm-Wert oder Kennungen.
-- Herkunft nur als Kategorie aus fester Liste (Spalte quelle, ab 08.12.2026, siehe Migration unten).

create table if not exists public.seitenaufrufe (
  tag date not null,
  pfad text not null check (char_length(pfad) between 1 and 160 and pfad ~ '^/[a-z0-9/-]*$'),
  anzahl integer not null default 0 check (anzahl >= 0),
  primary key (tag, pfad)
);
alter table public.seitenaufrufe enable row level security;

-- Zähler atomar erhöhen (ein Aufruf = +1).
create or replace function public.seitenaufruf_zaehlen(p_tag date, p_pfad text)
returns void
language sql
set search_path = public
as $$
  insert into public.seitenaufrufe (tag, pfad, anzahl) values (p_tag, p_pfad, 1)
  on conflict (tag, pfad) do update set anzahl = public.seitenaufrufe.anzahl + 1;
$$;
revoke execute on function public.seitenaufruf_zaehlen(date, text) from public, anon, authenticated;
grant execute on function public.seitenaufruf_zaehlen(date, text) to service_role;

create table if not exists public.einwilligungsprotokoll (
  id bigint generated always as identity primary key,
  zeitpunkt timestamptz not null default now(),
  aktion text not null check (aktion in ('alle', 'notwendige', 'auswahl', 'widerruf')),
  videos boolean not null,
  statistik boolean,            -- null, solange die Kategorie „Statistik“ nicht im Dialog steht
  dialog_version text not null check (char_length(dialog_version) <= 20),
  datenschutz_version text not null check (char_length(datenschutz_version) <= 20)
);
create index if not exists einwilligungsprotokoll_zeitpunkt_idx on public.einwilligungsprotokoll (zeitpunkt);
alter table public.einwilligungsprotokoll enable row level security;
-- Löschung nach 3 Jahren: stündlich durch netlify/functions/reminders.mjs.

-- ---------------------------------------------------------------------------
-- Migration Herkunftskategorie (Auftrag Herkunft eigene Zählung, 08.12.2026)
-- Einmal ausführen. Rückwärtsverträglich: Die alte Funktion mit zwei Argumenten zählt weiter
-- (als „unbekannt“), bis die neue Website-Version live ist.
-- Werte: Liste QUELLEN in src/lib/herkunft.mjs, dazu „unbekannt“ für Zeilen von vor der Migration.
-- Aufbewahrung: Tageszahlen werden nach 2 Jahren gelöscht (stündlich, netlify/functions/reminders.mjs).
-- ---------------------------------------------------------------------------
begin;
alter table public.seitenaufrufe add column if not exists quelle text not null default 'unbekannt';
alter table public.seitenaufrufe drop constraint if exists seitenaufrufe_quelle_check;
alter table public.seitenaufrufe add constraint seitenaufrufe_quelle_check check (quelle in (
  'chatgpt', 'perplexity', 'gemini', 'copilot', 'claude', 'google', 'suche-sonstige',
  'social', 'intern', 'direkt', 'sonstige', 'unbekannt'));
alter table public.seitenaufrufe drop constraint if exists seitenaufrufe_pkey;
alter table public.seitenaufrufe add primary key (tag, pfad, quelle);

create or replace function public.seitenaufruf_zaehlen(p_tag date, p_pfad text, p_quelle text)
returns void
language sql
set search_path = public
as $$
  insert into public.seitenaufrufe (tag, pfad, quelle, anzahl) values (p_tag, p_pfad, p_quelle, 1)
  on conflict (tag, pfad, quelle) do update set anzahl = public.seitenaufrufe.anzahl + 1;
$$;
revoke execute on function public.seitenaufruf_zaehlen(date, text, text) from public, anon, authenticated;
grant execute on function public.seitenaufruf_zaehlen(date, text, text) to service_role;

-- Alte Fassung (zwei Argumente) bleibt für den Übergang und zählt als „unbekannt“.
-- Nach dem Livegang der neuen Version entfernen: drop function public.seitenaufruf_zaehlen(date, text);
create or replace function public.seitenaufruf_zaehlen(p_tag date, p_pfad text)
returns void
language sql
set search_path = public
as $$
  insert into public.seitenaufrufe (tag, pfad, quelle, anzahl) values (p_tag, p_pfad, 'unbekannt', 1)
  on conflict (tag, pfad, quelle) do update set anzahl = public.seitenaufrufe.anzahl + 1;
$$;
commit;
