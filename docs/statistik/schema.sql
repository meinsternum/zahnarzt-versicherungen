-- Seitenzählung und anonymes Einwilligungsprotokoll (Auftrag Tracking Start, 08.12.2026).
-- Zugriff nur über den Service-Key vom Server (Netlify Functions). RLS aktiv, bewusst keine Policies.
-- Keine Spalte für IP, User-Agent, Referrer oder Kennungen.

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
