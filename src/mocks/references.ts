export interface Reference {
  id: string;
  company: string;
  person: string;
  city: string;
  sector: string;
  comment: string;
  image: string;
  logo?: string;
  rating: number;
}

export const references: Reference[] = [
  {
    id: "ref1",
    company: "Teknosa",
    person: "Ahmet Yılmaz",
    city: "İstanbul",
    sector: "Elektronik Perakende",
    comment: "Display Ürünler ile 3 yıldır çalışıyoruz. Mağazalarımız için ürettikleri lightbox sistemleri ve snap frame çerçeveler mükemmel kalitede. Hızlı teslimat ve profesyonel destek için teşekkürler.",
    image: "https://readdy.ai/api/search-image?query=professional%20business%20person%20portrait%20corporate%20headshot%20confident%20smile%20neutral%20background%20high%20quality%20photography&width=200&height=200&seq=ref1&orientation=squarish",
    rating: 5
  },
  {
    id: "ref2",
    company: "Arçelik Bayii",
    person: "Fatma Kaya",
    city: "Ankara",
    sector: "Beyaz Eşya",
    comment: "Fuar standlarımız için örümcek stand ve kumaş backdrop sistemleri aldık. Kalite ve fiyat dengesi mükemmel. Türkiye geneli teslimat çok hızlı. Kesinlikle tavsiye ederim.",
    image: "https://readdy.ai/api/search-image?query=professional%20businesswoman%20portrait%20corporate%20headshot%20confident%20smile%20neutral%20background%20high%20quality%20photography&width=200&height=200&seq=ref2&orientation=squarish",
    rating: 5
  },
  {
    id: "ref3",
    company: "Migros",
    person: "Mehmet Demir",
    city: "İzmir",
    sector: "Süpermarket",
    comment: "Mağazalarımız için roll up banner ve A pano siparişlerimizi hep Display Ürünler'den veriyoruz. 2-5 gün üretim süresi bizim için çok önemli. Hiç sorun yaşamadık.",
    image: "https://readdy.ai/api/search-image?query=professional%20business%20man%20portrait%20corporate%20headshot%20confident%20smile%20neutral%20background%20high%20quality%20photography%20middle%20aged&width=200&height=200&seq=ref3&orientation=squarish",
    rating: 5
  },
  {
    id: "ref4",
    company: "Starbucks Türkiye",
    person: "Zeynep Arslan",
    city: "İstanbul",
    sector: "Cafe & Restoran",
    comment: "Cafe konseptimize uygun ahşap A pano ve menü panoları için Display Ürünler'i tercih ettik. Tasarım kalitesi ve işçilik gerçekten üst düzey. Çok memnunuz.",
    image: "https://readdy.ai/api/search-image?query=professional%20businesswoman%20portrait%20corporate%20headshot%20confident%20smile%20neutral%20background%20high%20quality%20photography%20young&width=200&height=200&seq=ref4&orientation=squarish",
    rating: 5
  },
  {
    id: "ref5",
    company: "Koç Holding",
    person: "Ali Öztürk",
    city: "Bursa",
    sector: "Holding",
    comment: "Kurumsal etkinliklerimiz için modüler fuar standı ve lightbox sistemleri aldık. Profesyonel kurulum ekibi ve zamanında teslimat. Display Ürünler gerçek bir üretici firma.",
    image: "https://readdy.ai/api/search-image?query=professional%20business%20man%20portrait%20corporate%20headshot%20confident%20smile%20neutral%20background%20high%20quality%20photography%20senior&width=200&height=200&seq=ref5&orientation=squarish",
    rating: 5
  },
  {
    id: "ref6",
    company: "Antalya Fuar Merkezi",
    person: "Selin Çelik",
    city: "Antalya",
    sector: "Fuar & Etkinlik",
    comment: "Yıllık fuar organizasyonlarımız için düzenli olarak Display Ürünler'den alım yapıyoruz. Geniş ürün yelpazesi ve rekabetçi fiyatlar. Yedek parça garantisi de çok önemli.",
    image: "https://readdy.ai/api/search-image?query=professional%20businesswoman%20portrait%20corporate%20headshot%20confident%20smile%20neutral%20background%20high%20quality%20photography%20professional&width=200&height=200&seq=ref6&orientation=squarish",
    rating: 5
  },
  {
    id: "ref7",
    company: "Konya Büyükşehir Belediyesi",
    person: "Hasan Yıldız",
    city: "Konya",
    sector: "Kamu",
    comment: "Belediyemizin etkinlik ve tanıtım faaliyetleri için yelken bayrak ve outdoor reklam sistemleri temin ettik. Kalite ve dayanıklılık açısından çok memnunuz.",
    image: "https://readdy.ai/api/search-image?query=professional%20business%20man%20portrait%20corporate%20headshot%20confident%20smile%20neutral%20background%20high%20quality%20photography%20formal&width=200&height=200&seq=ref7&orientation=squarish",
    rating: 4
  },
  {
    id: "ref8",
    company: "Vakko",
    person: "Ayşe Şahin",
    city: "İstanbul",
    sector: "Moda & Tekstil",
    comment: "Mağazalarımız için SEG lightbox ve rondo çerçeve sistemleri aldık. Premium görünüm ve kalite tam beklentimizi karşıladı. Hızlı teslimat ve kurulum desteği için teşekkürler.",
    image: "https://readdy.ai/api/search-image?query=professional%20businesswoman%20portrait%20corporate%20headshot%20confident%20smile%20neutral%20background%20high%20quality%20photography%20elegant&width=200&height=200&seq=ref8&orientation=squarish",
    rating: 5
  }
];

export const stats = [
  { value: "2000+", label: "Mutlu Müşteri" },
  { value: "15+", label: "Yıllık Deneyim" },
  { value: "50+", label: "Ürün Çeşidi" },
  { value: "81", label: "İl Teslimat" }
];
