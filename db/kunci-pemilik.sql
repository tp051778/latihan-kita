-- KaRa Fit: Ken dan Audy bisa saling lihat, tapi tiap orang hanya bisa mengubah catatannya sendiri. Tanpa data.
-- Jalankan di Supabase project LATIHAN-KITA (bukan duit-kita) > SQL Editor. Aman dijalankan ulang. Catatan lama tidak berubah.
-- Penguncian mulai berlaku untuk seseorang setelah dia membuka Fit lewat KaraHomes sesudah login.
begin;
do $$ begin
  if to_regclass('public.lk_logs') is null or to_regprocedure('public.lk_get(text)') is null then
    raise exception 'Ini bukan database Fit. Buka project latihan-kita, lalu jalankan lagi.'; end if;
  -- fungsi simpan yang isinya di luar dugaan tidak ditimpa
  if exists (select 1 from pg_proc where pronamespace = 'public'::regnamespace and proname = 'lk_put' and prosrc !~ 'bukan pemilik'
      and regexp_replace(prosrc, '\s', '', 'g') <> regexp_replace($x$
begin
  if not exists (select 1 from public.lk_secret s where s.code = p_code) then raise exception 'kode salah'; end if;
  if p_id !~ '^[ak]_\d{4}-\d{2}-\d{2}$' then raise exception 'id salah'; end if;
  insert into public.lk_logs (id, data) values (p_id, p_data)
  on conflict on constraint lk_logs_pkey do update set data = excluded.data, updated_at = now();
end $x$, '\s', '', 'g')) then
    raise exception 'Fungsi lk_put berbeda dari yang diperkirakan. Belum ada yang diubah. Kirim screenshot pesan ini.'; end if;
end $$;

-- k = Ken, a = Audy. Yang disimpan cuma sidik (hash) kuncinya; kunci aslinya ada di akun KaraHomes masing-masing.
create table if not exists public.lk_kunci (
  orang text primary key check (orang in ('k', 'a')),
  sidik text not null unique,
  dibuat timestamptz not null default now()
);
alter table public.lk_kunci enable row level security;
revoke all on public.lk_kunci from public, anon, authenticated;

create or replace function public.lk_orang(p_kunci text) returns text language sql stable security definer set search_path = ''
as $$ select orang from public.lk_kunci where sidik = encode(sha256(convert_to(p_kunci, 'UTF8')), 'hex') $$;
revoke all on function public.lk_orang(text) from public, anon, authenticated;

-- Mendaftarkan kunci seseorang (sekali, tidak bisa ditimpa), lalu memberi tahu catatan siapa saja yang sudah terkunci.
create or replace function public.lk_klaim(p_code text, p_orang text default null, p_kunci text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.lk_secret s where s.code = p_code) then raise exception 'kode salah'; end if;
  if p_orang in ('k', 'a') and length(p_kunci) between 32 and 200 then
    insert into public.lk_kunci (orang, sidik) values (p_orang, encode(sha256(convert_to(p_kunci, 'UTF8')), 'hex')) on conflict do nothing;
  end if;
  return jsonb_build_object('milik', (select coalesce(jsonb_agg(orang order by orang), '[]') from public.lk_kunci), 'aku', public.lk_orang(p_kunci));
end $$;

drop function if exists public.lk_put(text, text, jsonb);
create or replace function public.lk_put(p_code text, p_id text, p_data jsonb, p_kunci text default null) returns void
language plpgsql security definer set search_path = '' as $$
declare o text := public.lk_orang(p_kunci); d jsonb := p_data; lama jsonb;
begin
  if not exists (select 1 from public.lk_secret s where s.code = p_code) then raise exception 'kode salah'; end if;
  if p_id !~ '^[ak]_\d{4}-\d{2}-\d{2}$' or jsonb_typeof(p_data) is distinct from 'object' then raise exception 'id salah'; end if;
  if p_id in ('k_1970-01-01', 'k_1970-01-03') then
    -- dipakai berdua: key foto, dan pengaturan [Ken, Audy]
    if o is null and exists (select 1 from public.lk_kunci) then raise exception 'bukan pemilik catatan ini'; end if;
    if p_id = 'k_1970-01-03' and o is not null then
      insert into public.lk_logs (id, data) values (p_id, p_data - 'pref') on conflict on constraint lk_logs_pkey do nothing;
      select l.data->'pref' into lama from public.lk_logs l where l.id = p_id for update;
      d := p_data || jsonb_build_object('pref', jsonb_build_array(
        coalesce(case when o = 'k' then p_data->'pref'->0 else lama->0 end, '{}'),
        coalesce(case when o = 'a' then p_data->'pref'->1 else lama->1 end, '{}')));
    end if;
  elsif o is distinct from left(p_id, 1) and (o is not null or exists (select 1 from public.lk_kunci k where k.orang = left(p_id, 1))) then
    raise exception 'bukan pemilik catatan ini';
  end if;
  insert into public.lk_logs (id, data) values (p_id, d)
  on conflict on constraint lk_logs_pkey do update set data = excluded.data, updated_at = now();
end $$;
revoke all on function public.lk_klaim(text, text, text), public.lk_put(text, text, jsonb, text) from public;
grant execute on function public.lk_klaim(text, text, text), public.lk_put(text, text, jsonb, text) to anon, authenticated;
commit;
notify pgrst, 'reload schema';
select 'Beres. Catatan Fit sekarang dikunci per orang.' as hasil;
