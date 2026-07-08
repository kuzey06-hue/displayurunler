# Display Ürünler - B2B Katalog & Lead Generation Websitesi

## 1. Proje Tanımı
Display Ürünler, Türkiye'nin önde gelen display sistemleri üreticisi için ultra premium B2B katalog ve lead generation websitesi. Hedef kitle: fuar katılımcıları, mağaza sahipleri, reklam ajansları, kurumsal firmalar. Temel değer: üretici gücü, hızlı teslimat, WhatsApp üzerinden kolay teklif alma.

## 2. Sayfa Yapısı
- `/` - Anasayfa (Hero, Kategoriler, Öne Çıkan Ürünler, Güven, SSS, Blog, CTA)
- `/urunler` - Ürünler (Kategori filtreli grid)
- `/urunler/:kategori` - Kategori sayfası
- `/urun/:slug` - Ürün detay sayfası
- `/hakkimizda` - Hakkımızda
- `/referanslar` - Referanslar
- `/sss` - Sıkça Sorulan Sorular
- `/blog` - Blog listesi
- `/blog/:slug` - Blog detay

## 3. Temel Özellikler
- [x] Akıllı navigasyon (ürün tipine + kullanım alanına göre)
- [x] WhatsApp teklif sistemi (ürün + varyasyon seçimi ile)
- [x] Ürün kategorileri (9 ana kategori)
- [x] Kullanım alanları (fuar, mağaza, cafe, ofis, dış mekan)
- [x] SEO optimizasyonu (şehir bazlı, Türkçe anahtar kelimeler)
- [x] Schema.org yapısal veri
- [x] Mobil uyumlu responsive tasarım
- [x] Glassmorphism + smooth animasyonlar
- [x] Floating WhatsApp butonu

## 4. Veri Modeli
Supabase gerekmez - tüm veriler mock data olarak src/mocks/ altında tutulur.

## 5. Entegrasyonlar
- Supabase: Gerekmez
- Shopify: Gerekmez
- Stripe: Gerekmez
- WhatsApp: wa.me linki ile pre-filled mesaj

## 6. Geliştirme Fazları

### Faz 1: Temel Yapı ve Anasayfa
- Hedef: Navbar, Footer, Anasayfa tamamlanacak
- Çıktı: Çalışan anasayfa

### Faz 2: Ürün Kataloğu
- Hedef: Ürünler listesi + detay sayfası + WhatsApp entegrasyonu
- Çıktı: Tam çalışan ürün kataloğu

### Faz 3: İçerik Sayfaları
- Hedef: Hakkımızda, Referanslar, SSS, Blog
- Çıktı: Tüm sayfalar tamamlanmış
