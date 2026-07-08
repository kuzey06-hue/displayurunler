export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "faq1",
    question: "Üretim süreniz ne kadar?",
    answer: "Standart ürünlerimiz için üretim süremiz 2-5 iş günüdür. Stokta bulunan ürünler için aynı gün kargo seçeneği de mevcuttur. Özel üretim ve büyük hacimli siparişler için süre değişebilir, detaylı bilgi için WhatsApp hattımızdan iletişime geçebilirsiniz.",
    category: "Üretim & Teslimat"
  },
  {
    id: "faq2",
    question: "Türkiye'nin her yerine teslimat yapıyor musunuz?",
    answer: "Evet, Türkiye'nin 81 iline teslimat yapıyoruz. İstanbul, Ankara, İzmir, Bursa, Antalya, Konya başta olmak üzere tüm şehirlere hızlı kargo ile gönderim sağlıyoruz. Büyük ve ağır ürünler için özel nakliye çözümleri de sunuyoruz.",
    category: "Üretim & Teslimat"
  },
  {
    id: "faq3",
    question: "Grafik tasarım hizmeti veriyor musunuz?",
    answer: "Evet, profesyonel grafik tasarım ekibimiz ile ürünleriniz için özel tasarım hizmeti sunuyoruz. Mevcut tasarımınızı da bize iletebilirsiniz. Baskı için gerekli dosya formatları: AI, PDF, EPS veya yüksek çözünürlüklü PNG/JPEG (300 DPI).",
    category: "Tasarım & Baskı"
  },
  {
    id: "faq4",
    question: "Minimum sipariş miktarı var mı?",
    answer: "Hayır, minimum sipariş miktarı şartımız yoktur. Tek adet siparişten büyük hacimli kurumsal siparişlere kadar her türlü talebi karşılıyoruz. Toplu siparişlerde özel fiyat avantajları sunuyoruz.",
    category: "Sipariş & Fiyat"
  },
  {
    id: "faq5",
    question: "Yedek parça temin edebilir miyim?",
    answer: "Evet, tüm ürünlerimiz için yedek parça garantisi veriyoruz. Taşıma çantaları, bağlantı aparatları, LED güç kaynakları ve diğer aksesuarları ayrıca temin edebilirsiniz. Yedek parça siparişleri için WhatsApp hattımızdan iletişime geçin.",
    category: "Garanti & Servis"
  },
  {
    id: "faq6",
    question: "Ürünlerin garantisi var mı?",
    answer: "Tüm ürünlerimiz için 1 yıl üretici garantisi sunuyoruz. Malzeme ve işçilik kaynaklı arızalarda ücretsiz onarım veya değişim yapıyoruz. LED sistemler için 2 yıl garanti geçerlidir.",
    category: "Garanti & Servis"
  },
  {
    id: "faq7",
    question: "Örümcek stand ile kumaş stand arasındaki fark nedir?",
    answer: "Örümcek stand, alüminyum profil iskelet üzerine baskılı grafik veya kumaş grafik gerilmesiyle oluşturulan sistemdir. Kumaş stand ise tension fabric teknolojisi kullanarak kumaşın iskelet üzerine gerilmesiyle kırışıksız, pürüzsüz yüzey elde edilen sistemdir. Kumaş standlar daha premium görünüm sunar ve yıkanabilir.",
    category: "Ürün Bilgisi"
  },
  {
    id: "faq8",
    question: "SEG lightbox nedir?",
    answer: "SEG (Silicone Edge Graphics) lightbox, kumaş grafiğin silikon kenar şeridi ile alüminyum profile sabitlendiği aydınlatmalı display sistemidir. LED arka aydınlatma ile mükemmel görüntü kalitesi sunar. 100 cm modüler genişlik ile istediğiniz boyuta ulaşabilirsiniz.",
    category: "Ürün Bilgisi"
  },
  {
    id: "faq9",
    question: "Fiyat teklifi nasıl alabilirim?",
    answer: "WhatsApp hattımız üzerinden hızlıca fiyat teklifi alabilirsiniz. Ürün sayfalarındaki 'Teklif Al' butonuna tıklayarak seçtiğiniz ürün ve özelliklerle birlikte otomatik mesaj oluşturabilirsiniz. Ayrıca web sitemizden iletişim formu doldurabilir veya doğrudan arayabilirsiniz.",
    category: "Sipariş & Fiyat"
  },
  {
    id: "faq10",
    question: "Kurulum hizmeti veriyor musunuz?",
    answer: "Büyük fuar standları ve modüler sistemler için kurulum hizmeti sunuyoruz. İstanbul, Ankara ve İzmir'de kendi kurulum ekibimiz mevcuttur. Diğer şehirler için anlaşmalı kurulum ekipleriyle hizmet veriyoruz. Kurulum hizmeti için ayrıca fiyatlandırma yapılmaktadır.",
    category: "Garanti & Servis"
  }
];
