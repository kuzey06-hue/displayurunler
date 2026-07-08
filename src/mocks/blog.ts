export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "blog1",
    slug: "istanbul-orumcek-stand-cozumleri",
    title: "İstanbul'da Örümcek Stand Çözümleri: Fuar ve Etkinlikler İçin En İyi Seçenekler",
    excerpt: "İstanbul'daki fuar ve etkinlikler için en uygun örümcek stand sistemlerini keşfedin. Üretici firmadan doğrudan alım avantajları ve hızlı teslimat seçenekleri.",
    content: "",
    category: "Stand Sistemleri",
    author: "Display Ürünler Ekibi",
    date: "15 Nisan 2026",
    readTime: "5 dk",
    image: "https://readdy.ai/api/search-image?query=Istanbul%20exhibition%20trade%20show%20spider%20display%20stand%20system%20professional%20booth%20setup%20modern%20interior%20photography%20commercial%20event&width=800&height=500&seq=blog1&orientation=landscape",
    tags: ["örümcek stand", "İstanbul", "fuar standı", "display sistemleri"]
  },
  {
    id: "blog2",
    slug: "ankara-roll-up-banner-uretimi",
    title: "Ankara Roll Up Banner Üretimi: Hızlı Teslimat ve Kaliteli Baskı",
    excerpt: "Ankara'da roll up banner ihtiyacınız için üretici firmadan doğrudan alım. 2-5 gün üretim süresi, yüksek baskı kalitesi ve rekabetçi fiyatlar.",
    content: "",
    category: "Stand Sistemleri",
    author: "Display Ürünler Ekibi",
    date: "10 Nisan 2026",
    readTime: "4 dk",
    image: "https://readdy.ai/api/search-image?query=Ankara%20roll%20up%20banner%20stand%20display%20professional%20advertising%20retractable%20banner%20modern%20office%20commercial%20photography&width=800&height=500&seq=blog2&orientation=landscape",
    tags: ["roll up banner", "Ankara", "banner baskı", "reklam standı"]
  },
  {
    id: "blog3",
    slug: "izmir-fuar-stand-sistemleri",
    title: "İzmir Fuar Stand Sistemleri: Modüler ve Özelleştirilebilir Çözümler",
    excerpt: "İzmir'deki fuarlar için modüler fuar stand sistemleri. Truss, lightbox ve kumaş panel kombinasyonları ile tam özelleştirme imkanı.",
    content: "",
    category: "Fuar Sistemleri",
    author: "Display Ürünler Ekibi",
    date: "5 Nisan 2026",
    readTime: "6 dk",
    image: "https://readdy.ai/api/search-image?query=Izmir%20trade%20show%20exhibition%20modular%20booth%20stand%20system%20professional%20display%20modern%20interior%20commercial%20photography%20event&width=800&height=500&seq=blog3&orientation=landscape",
    tags: ["fuar standı", "İzmir", "modüler stand", "fuar sistemleri"]
  },
  {
    id: "blog4",
    slug: "lightbox-tabela-nedir",
    title: "Lightbox Tabela Nedir? SEG Lightbox Sistemlerinin Avantajları",
    excerpt: "Lightbox tabela sistemleri hakkında kapsamlı rehber. SEG lightbox, LED aydınlatma ve kumaş grafik teknolojilerinin avantajları.",
    content: "",
    category: "Lightbox Sistemleri",
    author: "Display Ürünler Ekibi",
    date: "1 Nisan 2026",
    readTime: "7 dk",
    image: "https://readdy.ai/api/search-image?query=LED%20lightbox%20tabela%20illuminated%20display%20panel%20backlit%20signage%20system%20modern%20retail%20store%20commercial%20photography%20bright%20light&width=800&height=500&seq=blog4&orientation=landscape",
    tags: ["lightbox tabela", "SEG lightbox", "LED display", "aydınlatmalı tabela"]
  },
  {
    id: "blog5",
    slug: "bursa-kumas-stand-sistemleri",
    title: "Bursa'da Kumaş Stand Sistemleri: Tension Fabric Teknolojisi",
    excerpt: "Bursa'daki işletmeler için kumaş stand sistemleri. Tension fabric teknolojisi ile kırışıksız, pürüzsüz görüntü kalitesi.",
    content: "",
    category: "Kumaş Stand Sistemleri",
    author: "Display Ürünler Ekibi",
    date: "28 Mart 2026",
    readTime: "5 dk",
    image: "https://readdy.ai/api/search-image?query=fabric%20tension%20display%20stand%20system%20trade%20show%20backdrop%20seamless%20graphic%20professional%20exhibition%20modern%20commercial%20photography&width=800&height=500&seq=blog5&orientation=landscape",
    tags: ["kumaş stand", "Bursa", "tension fabric", "backdrop stand"]
  },
  {
    id: "blog6",
    slug: "antalya-dis-mekan-reklam-sistemleri",
    title: "Antalya Dış Mekan Reklam Sistemleri: Rüzgar ve Güneşe Dayanıklı Çözümler",
    excerpt: "Antalya'nın iklim koşullarına uygun dış mekan reklam sistemleri. Yelken bayrak, A pano ve su geçirmez reklam çözümleri.",
    content: "",
    category: "Dış Mekan Sistemleri",
    author: "Display Ürünler Ekibi",
    date: "20 Mart 2026",
    readTime: "4 dk",
    image: "https://readdy.ai/api/search-image?query=outdoor%20advertising%20display%20systems%20feather%20flag%20A%20frame%20sign%20sunny%20weather%20commercial%20street%20photography%20daylight%20urban&width=800&height=500&seq=blog6&orientation=landscape",
    tags: ["dış mekan reklam", "Antalya", "yelken bayrak", "A pano"]
  }
];
