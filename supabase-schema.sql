-- =====================================================================
-- Display Ürünler — Supabase Şeması
-- Supabase Dashboard > SQL Editor > New query > yapıştır > Run
-- (drmaxx'ten AYRI bir projede çalıştırılmalı)
-- =====================================================================

-- ---------- ÜRÜNLER ----------
create table if not exists products (
  id               text primary key,
  slug             text unique not null,
  name             text not null,
  category         text default '',
  category_slug    text default '',
  usage_areas      text[] default '{}',
  short_desc       text default '',
  description      text default '',
  image            text default '',
  images           text[] default '{}',
  badge            text default '',
  variants         jsonb default '[]',       -- [{ "label": "Boyut", "options": ["3x1","3x2"] }]
  features         text[] default '{}',
  in_stock         boolean default true,
  fast_delivery    boolean default false,
  today_production boolean default false,
  featured         boolean default false,
  sort_order       integer default 0,
  active           boolean default true,
  created_at       timestamptz default now()
);

-- ---------- KATEGORİLER ----------
create table if not exists categories (
  id            text primary key,
  slug          text unique not null,
  name          text not null,
  icon          text default '',
  description   text default '',
  image         text default '',
  product_count integer default 0,
  sort_order    integer default 0,
  created_at    timestamptz default now()
);

-- ---------- KULLANIM ALANLARI ----------
create table if not exists usage_areas (
  id          text primary key,
  slug        text unique not null,
  name        text not null,
  description text default '',
  image       text default '',
  categories  text[] default '{}',
  sort_order  integer default 0,
  created_at  timestamptz default now()
);

-- ---------- BLOG ----------
create table if not exists blog_posts (
  id         text primary key,
  slug       text unique not null,
  title      text not null,
  excerpt    text default '',
  content    text default '',
  category   text default '',
  author     text default '',
  date       text default '',
  read_time  text default '',
  image      text default '',
  tags       text[] default '{}',
  published  boolean default true,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- ---------- SSS ----------
create table if not exists faq_items (
  id         text primary key,
  question   text not null,
  answer     text default '',
  category   text default '',
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- ---------- REFERANSLAR ----------
create table if not exists refs (
  id         text primary key,
  company    text not null,
  person     text default '',
  city       text default '',
  sector     text default '',
  comment    text default '',
  image      text default '',
  logo       text default '',
  rating     integer default 5,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- ---------- TEKLİF TALEPLERİ (LEADS) ----------
create table if not exists leads (
  id         uuid primary key default gen_random_uuid(),
  name       text default '',
  phone      text default '',
  email      text default '',
  product    text default '',
  message    text default '',
  source     text default 'form',      -- 'form' | 'whatsapp'
  status     text default 'yeni',      -- 'yeni' | 'arandi' | 'kapandi'
  created_at timestamptz default now()
);

-- ---------- SİTE AYARLARI (key/value) ----------
create table if not exists site_settings (
  key        text primary key,
  value      jsonb default '{}',
  updated_at timestamptz default now()
);

-- Varsayılan ayar satırları
insert into site_settings (key, value) values
  ('contact', '{"phone":"+90 555 000 00 00","whatsapp":"905550000000","email":"info@displayurunler.com","address":"İstanbul, Türkiye"}'),
  ('social',  '{"instagram":"","facebook":"","linkedin":"","youtube":""}'),
  ('seo',     '{"title":"Display Ürünler — Stand, Lightbox, Reklam Sistemleri","description":"Üretici firmadan display sistemleri. Hızlı teslimat, WhatsApp ile kolay teklif."}'),
  ('home',    '{"heroTitle":"Türkiye''nin Display Sistemleri Üreticisi","heroSubtitle":"Stand, lightbox, çerçeve ve reklam sistemlerinde üreticiden doğrudan alım.","ctaTitle":"Projeniz için teklif alın","ctaSubtitle":"WhatsApp üzerinden dakikalar içinde fiyat teklifi."}'),
  ('stats',   '[{"value":"2000+","label":"Mutlu Müşteri"},{"value":"15+","label":"Yıllık Deneyim"},{"value":"50+","label":"Ürün Çeşidi"},{"value":"81","label":"İl Teslimat"}]')
on conflict (key) do nothing;

-- =====================================================================
-- ROW LEVEL SECURITY
-- İçerik tabloları: herkes okur, sadece giriş yapmış admin yazar.
-- =====================================================================
alter table products      enable row level security;
alter table categories    enable row level security;
alter table usage_areas   enable row level security;
alter table blog_posts    enable row level security;
alter table faq_items     enable row level security;
alter table refs          enable row level security;
alter table site_settings enable row level security;
alter table leads         enable row level security;

-- Herkese açık OKUMA (içerik)
do $$
declare t text;
begin
  foreach t in array array['products','categories','usage_areas','blog_posts','faq_items','refs','site_settings']
  loop
    execute format('drop policy if exists "public_read" on %I;', t);
    execute format('create policy "public_read" on %I for select using (true);', t);
    execute format('drop policy if exists "auth_write" on %I;', t);
    execute format('create policy "auth_write" on %I for all to authenticated using (true) with check (true);', t);
  end loop;
end $$;

-- LEADS: herkes ekler (form gönderimi), sadece admin okur/günceller/siler
drop policy if exists "leads_public_insert" on leads;
create policy "leads_public_insert" on leads for insert with check (true);
drop policy if exists "leads_auth_read" on leads;
create policy "leads_auth_read" on leads for select to authenticated using (true);
drop policy if exists "leads_auth_update" on leads;
create policy "leads_auth_update" on leads for update to authenticated using (true) with check (true);
drop policy if exists "leads_auth_delete" on leads;
create policy "leads_auth_delete" on leads for delete to authenticated using (true);

-- =====================================================================
-- STORAGE — görsel yükleme için 'media' bucket (public read)
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media_public_read" on storage.objects;
create policy "media_public_read" on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists "media_auth_insert" on storage.objects;
create policy "media_auth_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'media');

drop policy if exists "media_auth_update" on storage.objects;
create policy "media_auth_update" on storage.objects
  for update to authenticated using (bucket_id = 'media');

drop policy if exists "media_auth_delete" on storage.objects;
create policy "media_auth_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'media');
