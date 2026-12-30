-- Fyzika 9: odpovědi k pracovním listům za PINem. Autor: Vojtěch Konopa.
-- Tabulky nejsou přes web čitelné vůbec (RLS bez pravidel, odebraná práva), ven vedou jen dvě funkce dole.
create table public.fyzika_odpovedi (
  hodina text primary key,                 -- složka hodiny, třeba 'transformator'
  data jsonb not null,                     -- odpovědi v pořadí otázek
  zmeneno timestamptz not null default now()
);
create table public.fyzika_pin (
  jediny boolean primary key default true check (jediny),
  otisk text not null                      -- bcrypt, samotný PIN se neukládá
);
create table public.fyzika_zarizeni (
  otisk text primary key,                  -- sha256 klíče, který si drží odemčené zařízení
  odemceno timestamptz not null default now()
);
create table public.fyzika_pokusy (kdy timestamptz not null default now()); -- jen časy špatných pokusů, nic o tom, kdo to byl

alter table public.fyzika_odpovedi enable row level security;
alter table public.fyzika_pin enable row level security;
alter table public.fyzika_zarizeni enable row level security;
alter table public.fyzika_pokusy enable row level security;
revoke all on public.fyzika_odpovedi, public.fyzika_pin, public.fyzika_zarizeni, public.fyzika_pokusy from public, anon, authenticated;

-- PIN → klíč pro zařízení. Po 10 špatných pokusech za 15 minut nikdo nový neodemkne, už odemčená zařízení jedou dál.
create function public.fyzika_odemkni(p_pin text) returns jsonb
language plpgsql volatile security definer set search_path = '' as $$
declare v_klic text;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext('fyzika_odemkni')); -- souběžné pokusy jdou po jednom
  delete from public.fyzika_pokusy where kdy < now() - interval '15 minutes';
  if (select count(*) from public.fyzika_pokusy) >= 10 then return jsonb_build_object('stav', 'pockej'); end if;
  if not exists (select 1 from public.fyzika_pin where otisk = extensions.crypt(coalesce(p_pin, ''), otisk)) then
    insert into public.fyzika_pokusy default values;
    return jsonb_build_object('stav', 'spatne');
  end if;
  v_klic := encode(extensions.gen_random_bytes(32), 'hex');
  insert into public.fyzika_zarizeni (otisk) values (encode(extensions.digest(v_klic, 'sha256'), 'hex'));
  return jsonb_build_object('stav', 'ok', 'klic', v_klic);
end $$;

-- Klíč zařízení → všechny odpovědi. Bez platného klíče vrátí null.
create function public.fyzika_odpovedi_vse(p_klic text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_object_agg(o.hodina, o.data) from public.fyzika_odpovedi o
  where exists (select 1 from public.fyzika_zarizeni z where z.otisk = encode(extensions.digest(coalesce(p_klic, ''), 'sha256'), 'hex'));
$$;

revoke all on function public.fyzika_odemkni(text), public.fyzika_odpovedi_vse(text) from public;
grant execute on function public.fyzika_odemkni(text), public.fyzika_odpovedi_vse(text) to anon, authenticated;
