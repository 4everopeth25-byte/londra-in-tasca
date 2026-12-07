-- Modifiche all'itinerario fatte dall'app (solo gli organizzatori scrivono, chiunque legge).
-- Esegui una volta in SQL Editor. Le modifiche si sovrappongono a dati.js: non lo toccano.
create table if not exists public.itinerario_modifiche (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  giorno smallint not null check (giorno between 0 and 4),
  k text not null check (char_length(k) between 1 and 120),
  azione text not null check (azione in ('mod', 'nuova', 'togli')),
  dati jsonb not null default '{}'::jsonb check (octet_length(dati::text) <= 3000),
  dopo text check (dopo is null or char_length(dopo) <= 120),
  autore text check (autore is null or char_length(autore) <= 40),
  ts timestamptz not null default now()
);
create index if not exists itinerario_modifiche_giorno on public.itinerario_modifiche (giorno, ts);
alter table public.itinerario_modifiche enable row level security;
drop policy if exists im_leggi on public.itinerario_modifiche;
drop policy if exists im_inserisci on public.itinerario_modifiche;
drop policy if exists im_cancella on public.itinerario_modifiche;
create policy im_leggi on public.itinerario_modifiche for select to anon, authenticated using (true);
create policy im_inserisci on public.itinerario_modifiche for insert to authenticated with check (public.organizzatore(campaign_id));
create policy im_cancella on public.itinerario_modifiche for delete to authenticated using (public.organizzatore(campaign_id));
revoke all on public.itinerario_modifiche from anon, authenticated;
grant select on public.itinerario_modifiche to anon, authenticated;
grant insert, delete on public.itinerario_modifiche to authenticated;
