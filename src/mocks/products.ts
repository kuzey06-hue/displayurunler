export interface ProductVariant {
  label: string;
  options: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  usageAreas: string[];
  shortDesc: string;
  description: string;
  image: string;
  images: string[];
  badge: string;
  variants: ProductVariant[];
  features: string[];
  inStock: boolean;
  fastDelivery: boolean;
  todayProduction: boolean;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  icon: string;
  description: string;
  productCount: number;
  image: string;
}

export interface UsageArea {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  categories: string[];
}

export const categories: Category[] = [
  {
    id: "stand-sistemleri",
    slug: "stand-sistemleri",
    name: "Stand Sistemleri",
    icon: "ri-layout-top-line",
    description: "Örümcek stand, roll up banner, X banner ve promosyon standları",
    productCount: 24,
    image: "https://readdy.ai/api/search-image?query=professional%20exhibition%20stand%20display%20system%20aluminum%20frame%20white%20background%20clean%20minimal%20product%20photography%20studio%20lighting%20high%20quality%20commercial&width=400&height=300&seq=cat1&orientation=landscape"
  },
  {
    id: "kumas-stand",
    slug: "kumas-stand-sistemleri",
    name: "Kumaş Stand Sistemleri",
    icon: "ri-artboard-line",
    description: "Kumaş örümcek stand, boru pano, tension fabric ve backdrop sistemleri",
    productCount: 18,
    image: "https://readdy.ai/api/search-image?query=fabric%20tension%20display%20stand%20system%20trade%20show%20backdrop%20white%20seamless%20background%20professional%20product%20photography%20studio&width=400&height=300&seq=cat2&orientation=landscape"
  },
  {
    id: "lightbox",
    slug: "lightbox-sistemleri",
    name: "Lightbox Sistemleri",
    icon: "ri-lightbulb-line",
    description: "SEG lightbox, LED lightbox, totemler ve akrilik LED paneller",
    productCount: 16,
    image: "https://readdy.ai/api/search-image?query=LED%20lightbox%20illuminated%20display%20panel%20backlit%20signage%20system%20white%20background%20clean%20product%20photography%20commercial%20advertising&width=400&height=300&seq=cat3&orientation=landscape"
  },
  {
    id: "cerceve-poster",
    slug: "cerceve-poster-sistemleri",
    name: "Çerçeve ve Poster Sistemleri",
    icon: "ri-image-line",
    description: "Rondo çerçeve, alüminyum snap frame, ahşap çerçeve ve poster tutucular",
    productCount: 20,
    image: "https://readdy.ai/api/search-image?query=aluminum%20snap%20frame%20poster%20holder%20display%20frame%20system%20white%20background%20clean%20minimal%20product%20photography%20commercial&width=400&height=300&seq=cat4&orientation=landscape"
  },
  {
    id: "brosurlu",
    slug: "brosurlu-sunum-sistemleri",
    name: "Broşürlük ve Sunum Sistemleri",
    icon: "ri-file-list-line",
    description: "Zigzag broşürlük, akrilik broşürlük, masaüstü ve ayaklı föylük sistemleri",
    productCount: 14,
    image: "https://readdy.ai/api/search-image?query=brochure%20holder%20display%20stand%20acrylic%20literature%20rack%20white%20background%20clean%20product%20photography%20office%20commercial&width=400&height=300&seq=cat5&orientation=landscape"
  },
  {
    id: "dis-mekan",
    slug: "dis-mekan-reklam-sistemleri",
    name: "Dış Mekan Reklam Sistemleri",
    icon: "ri-building-line",
    description: "A pano, kaldırım panoları, yelken bayrak ve su geçirmez reklam sistemleri",
    productCount: 12,
    image: "https://readdy.ai/api/search-image?query=outdoor%20advertising%20display%20system%20pavement%20sign%20board%20feather%20flag%20white%20background%20clean%20product%20photography%20commercial&width=400&height=300&seq=cat6&orientation=landscape"
  },
  {
    id: "fuar-tanitim",
    slug: "fuar-tanitim-sistemleri",
    name: "Fuar ve Tanıtım Sistemleri",
    icon: "ri-store-line",
    description: "Modüler fuar standları, truss sistemleri, tanıtım masaları",
    productCount: 10,
    image: "https://readdy.ai/api/search-image?query=modular%20exhibition%20booth%20trade%20show%20stand%20system%20professional%20display%20white%20background%20clean%20product%20photography%20commercial&width=400&height=300&seq=cat7&orientation=landscape"
  },
  {
    id: "ahsap-dekoratif",
    slug: "ahsap-dekoratif-urunler",
    name: "Ahşap ve Dekoratif Ürünler",
    icon: "ri-palette-line",
    description: "Ahşap A pano, şövale, menü panoları, kürsü ve dekoratif display ürünleri",
    productCount: 15,
    image: "https://readdy.ai/api/search-image?query=wooden%20display%20stand%20easel%20menu%20board%20decorative%20signage%20white%20background%20clean%20minimal%20product%20photography%20commercial&width=400&height=300&seq=cat8&orientation=landscape"
  },
  {
    id: "aksesuarlar",
    slug: "aksesuarlar",
    name: "Aksesuarlar",
    icon: "ri-tools-line",
    description: "Taşıma çantaları, bağlantı aparatları, LED güç kaynakları ve yedek parçalar",
    productCount: 30,
    image: "https://readdy.ai/api/search-image?query=display%20stand%20accessories%20carrying%20bag%20connector%20parts%20LED%20power%20supply%20white%20background%20clean%20product%20photography%20commercial&width=400&height=300&seq=cat9&orientation=landscape"
  }
];

export const usageAreas: UsageArea[] = [
  {
    id: "fuar",
    slug: "fuar",
    name: "Fuar & Etkinlik",
    description: "Fuar standları, backdrop sistemleri ve tanıtım çözümleri",
    image: "https://readdy.ai/api/search-image?query=professional%20trade%20show%20exhibition%20hall%20booth%20display%20stands%20colorful%20banners%20corporate%20event%20modern%20interior%20wide%20angle%20photography&width=600&height=400&seq=usage1&orientation=landscape",
    categories: ["stand-sistemleri", "kumas-stand", "fuar-tanitim", "lightbox"]
  },
  {
    id: "magaza",
    slug: "magaza",
    name: "Mağaza & Showroom",
    description: "Mağaza içi display ve tanıtım sistemleri",
    image: "https://readdy.ai/api/search-image?query=modern%20retail%20store%20showroom%20interior%20display%20systems%20product%20presentation%20elegant%20lighting%20commercial%20space%20photography&width=600&height=400&seq=usage2&orientation=landscape",
    categories: ["lightbox", "cerceve-poster", "ahsap-dekoratif"]
  },
  {
    id: "cafe-restoran",
    slug: "cafe-restoran",
    name: "Cafe & Restoran",
    description: "Menü panoları, broşürlükler ve dekoratif display ürünleri",
    image: "https://readdy.ai/api/search-image?query=modern%20cafe%20restaurant%20interior%20menu%20board%20display%20elegant%20warm%20lighting%20commercial%20space%20photography%20cozy%20atmosphere&width=600&height=400&seq=usage3&orientation=landscape",
    categories: ["ahsap-dekoratif", "brosurlu", "cerceve-poster"]
  },
  {
    id: "ofis",
    slug: "ofis",
    name: "Ofis & Kurumsal",
    description: "Ofis içi sunum ve bilgilendirme sistemleri",
    image: "https://readdy.ai/api/search-image?query=modern%20corporate%20office%20interior%20presentation%20display%20systems%20professional%20workspace%20clean%20minimal%20photography&width=600&height=400&seq=usage4&orientation=landscape",
    categories: ["brosurlu", "cerceve-poster", "lightbox"]
  },
  {
    id: "dis-mekan",
    slug: "dis-mekan",
    name: "Dış Mekan",
    description: "Rüzgar dayanıklı, su geçirmez dış mekan reklam sistemleri",
    image: "https://readdy.ai/api/search-image?query=outdoor%20advertising%20display%20systems%20street%20sidewalk%20signs%20feather%20flags%20urban%20environment%20commercial%20photography%20daylight&width=600&height=400&seq=usage5&orientation=landscape",
    categories: ["dis-mekan", "stand-sistemleri"]
  },
  {
    id: "otel-kongre",
    slug: "otel-kongre",
    name: "Otel & Kongre",
    description: "Kongre, seminer ve otel lobisi display çözümleri",
    image: "https://readdy.ai/api/search-image?query=hotel%20lobby%20congress%20center%20display%20systems%20elegant%20signage%20professional%20event%20space%20modern%20interior%20photography&width=600&height=400&seq=usage6&orientation=landscape",
    categories: ["stand-sistemleri", "lightbox", "fuar-tanitim"]
  }
];

export const products: Product[] = [
  // ── STAND SİSTEMLERİ ──────────────────────────────────────────────────────
  {
    id: "orumcek-stand",
    slug: "orumcek-stand",
    name: "Örümcek Stand Sistemi",
    category: "Stand Sistemleri",
    categorySlug: "stand-sistemleri",
    usageAreas: ["fuar", "magaza", "otel-kongre"],
    shortDesc: "3x1'den 3x8'e kadar düz ve oval seçeneklerle profesyonel örümcek stand sistemleri. Hızlı kurulum, taşıma çantalı.",
    description: "Türkiye'nin en çok tercih edilen örümcek stand sistemi. Alüminyum profil yapısı ile hafif ve dayanıklı. Düz ve oval model seçenekleri, 3x1'den 3x8'e kadar geniş boyut yelpazesi. Kumaş veya baskılı grafik seçeneği. Taşıma çantası dahil.",
    image: "https://readdy.ai/api/search-image?query=professional%20spider%20display%20stand%20system%20aluminum%20frame%20fabric%20graphic%20exhibition%20booth%20white%20background%20clean%20studio%20photography%20commercial%20product&width=600&height=500&seq=prod1&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=professional%20spider%20display%20stand%20system%20aluminum%20frame%20fabric%20graphic%20exhibition%20booth%20white%20background%20clean%20studio%20photography%20commercial%20product&width=600&height=500&seq=prod1a&orientation=portrait"],
    badge: "Çok Satan",
    variants: [
      { label: "Boyut", options: ["3x1", "3x2", "3x3", "3x4", "3x5", "3x6", "3x8"] },
      { label: "Model", options: ["Düz", "Oval"] },
      { label: "Grafik", options: ["Kumaş Grafik", "Baskılı Grafik", "Grafiksiz"] }
    ],
    features: ["Alüminyum profil yapı", "Taşıma çantası dahil", "Hızlı kurulum", "Yedek parça garantisi"],
    inStock: true, fastDelivery: true, todayProduction: true
  },
  {
    id: "roll-up-banner",
    slug: "roll-up-banner",
    name: "Roll Up Banner",
    category: "Stand Sistemleri",
    categorySlug: "stand-sistemleri",
    usageAreas: ["fuar", "magaza", "ofis", "otel-kongre"],
    shortDesc: "85x200'den 200x200'e kadar geniş boyut seçenekleri. Premium alüminyum kasalı, yüksek baskı kaliteli roll up banner.",
    description: "Profesyonel roll up banner sistemleri. Premium alüminyum kasa, yüksek çözünürlüklü baskı, taşıma çantası dahil.",
    image: "https://readdy.ai/api/search-image?query=roll%20up%20banner%20stand%20display%20retractable%20aluminum%20case%20white%20background%20clean%20studio%20product%20photography%20commercial%20advertising%20display&width=600&height=500&seq=prod2&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=roll%20up%20banner%20stand%20display%20retractable%20aluminum%20case%20white%20background%20clean%20studio%20product%20photography%20commercial%20advertising%20display&width=600&height=500&seq=prod2a&orientation=portrait"],
    badge: "Stokta Var",
    variants: [
      { label: "Boyut", options: ["85x200 cm", "100x200 cm", "120x200 cm", "150x200 cm", "200x200 cm"] },
      { label: "Kasa Tipi", options: ["Standart Alüminyum", "Premium Alüminyum", "Ekonomik"] }
    ],
    features: ["Premium alüminyum kasa", "Yüksek çözünürlük baskı", "Taşıma çantası dahil", "2-5 gün teslimat"],
    inStock: true, fastDelivery: true, todayProduction: false
  },
  {
    id: "x-banner",
    slug: "x-banner",
    name: "X Banner Stand",
    category: "Stand Sistemleri",
    categorySlug: "stand-sistemleri",
    usageAreas: ["fuar", "magaza", "ofis"],
    shortDesc: "60x160 ve 80x180 cm boyutlarında ekonomik X banner stand. Hafif, taşınabilir ve hızlı kurulum.",
    description: "Ekonomik X banner stand sistemi. 60x160 ve 80x180 cm boyut seçenekleri. Hafif alüminyum iskelet. Hızlı kurulum. Taşıma çantası dahil.",
    image: "https://readdy.ai/api/search-image?query=X%20banner%20stand%20display%20system%20aluminum%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial%20advertising%20lightweight&width=600&height=500&seq=prod11&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=X%20banner%20stand%20display%20system%20aluminum%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial%20advertising%20lightweight&width=600&height=500&seq=prod11a&orientation=portrait"],
    badge: "Ekonomik",
    variants: [
      { label: "Boyut", options: ["60x160 cm", "80x180 cm"] },
      { label: "Grafik", options: ["Grafik Dahil", "Grafiksiz"] }
    ],
    features: ["Hafif alüminyum iskelet", "Hızlı kurulum", "Taşıma çantası dahil", "Ekonomik fiyat"],
    inStock: true, fastDelivery: true, todayProduction: true
  },
  {
    id: "quick-banner",
    slug: "quick-banner",
    name: "Quick Banner Stand",
    category: "Stand Sistemleri",
    categorySlug: "stand-sistemleri",
    usageAreas: ["fuar", "magaza", "ofis"],
    shortDesc: "Saniyeler içinde kurulum yapabileceğiniz quick banner stand. Çift taraflı baskı seçeneği ile maksimum görünürlük.",
    description: "Hızlı kurulum için tasarlanmış quick banner stand sistemi. Çift taraflı baskı seçeneği. Dayanıklı alüminyum kasa. Kompakt taşıma çantası. Fuar ve etkinliklerde ideal.",
    image: "https://readdy.ai/api/search-image?query=quick%20banner%20stand%20display%20system%20fast%20setup%20aluminum%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial%20advertising&width=600&height=500&seq=prod13&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=quick%20banner%20stand%20display%20system%20fast%20setup%20aluminum%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial%20advertising&width=600&height=500&seq=prod13a&orientation=portrait"],
    badge: "Hızlı Kurulum",
    variants: [
      { label: "Boyut", options: ["80x200 cm", "100x200 cm"] },
      { label: "Taraf", options: ["Tek Taraflı", "Çift Taraflı"] },
      { label: "Grafik", options: ["Grafik Dahil", "Grafiksiz"] }
    ],
    features: ["Saniyeler içinde kurulum", "Çift taraflı seçenek", "Dayanıklı alüminyum kasa", "Kompakt taşıma çantası"],
    inStock: true, fastDelivery: true, todayProduction: true
  },
  {
    id: "tripod-banner",
    slug: "tripod-banner",
    name: "Tripod Banner Stand",
    category: "Stand Sistemleri",
    categorySlug: "stand-sistemleri",
    usageAreas: ["fuar", "magaza", "ofis", "otel-kongre"],
    shortDesc: "Ayarlanabilir yükseklikli tripod banner stand. Stabil üç ayak yapısı ile her zeminde güvenli kullanım.",
    description: "Profesyonel tripod banner stand sistemi. Ayarlanabilir yükseklik (150-200 cm). Stabil üç ayak yapısı. Hafif alüminyum gövde. Taşıma çantası dahil. Fuar, kongre ve etkinliklerde ideal.",
    image: "https://readdy.ai/api/search-image?query=tripod%20banner%20stand%20display%20system%20adjustable%20height%20three%20legs%20aluminum%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod14&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=tripod%20banner%20stand%20display%20system%20adjustable%20height%20three%20legs%20aluminum%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod14a&orientation=portrait"],
    badge: "Stokta Var",
    variants: [
      { label: "Boyut", options: ["60x160 cm", "80x200 cm"] },
      { label: "Yükseklik", options: ["150 cm", "180 cm", "200 cm"] }
    ],
    features: ["Ayarlanabilir yükseklik", "Stabil üç ayak", "Hafif alüminyum", "Taşıma çantası dahil"],
    inStock: true, fastDelivery: true, todayProduction: false
  },
  {
    id: "mini-banner",
    slug: "mini-banner",
    name: "Mini Banner Stand",
    category: "Stand Sistemleri",
    categorySlug: "stand-sistemleri",
    usageAreas: ["magaza", "ofis", "cafe-restoran"],
    shortDesc: "Masaüstü ve tezgah üstü için kompakt mini banner stand. Küçük alanlarda büyük etki.",
    description: "Masaüstü ve tezgah üstü kullanım için tasarlanmış mini banner stand. Kompakt boyut, büyük etki. Alüminyum kasa. Kolay grafik değişimi. Mağaza, ofis ve cafe tezgahları için ideal.",
    image: "https://readdy.ai/api/search-image?query=mini%20banner%20stand%20tabletop%20display%20small%20compact%20aluminum%20white%20background%20clean%20studio%20product%20photography%20commercial%20desk&width=600&height=500&seq=prod15&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=mini%20banner%20stand%20tabletop%20display%20small%20compact%20aluminum%20white%20background%20clean%20studio%20product%20photography%20commercial%20desk&width=600&height=500&seq=prod15a&orientation=portrait"],
    badge: "Kompakt",
    variants: [
      { label: "Boyut", options: ["20x60 cm", "30x80 cm", "40x100 cm"] },
      { label: "Grafik", options: ["Grafik Dahil", "Grafiksiz"] }
    ],
    features: ["Masaüstü kullanım", "Kompakt tasarım", "Kolay grafik değişimi", "Alüminyum kasa"],
    inStock: true, fastDelivery: true, todayProduction: true
  },

  // ── KUMAŞ STAND SİSTEMLERİ ────────────────────────────────────────────────
  {
    id: "kumas-orumcek-stand",
    slug: "kumas-orumcek-stand",
    name: "Kumaş Örümcek Stand",
    category: "Kumaş Stand Sistemleri",
    categorySlug: "kumas-stand-sistemleri",
    usageAreas: ["fuar", "magaza", "otel-kongre"],
    shortDesc: "Tension fabric teknolojisi ile mükemmel görüntü kalitesi. Fuar ve tanıtım etkinlikleri için ideal kumaş örümcek stand.",
    description: "Tension fabric teknolojisi kullanan kumaş örümcek stand sistemi. Kırışıksız, pürüzsüz yüzey. Yıkanabilir kumaş grafik. Hafif alüminyum iskelet.",
    image: "https://readdy.ai/api/search-image?query=fabric%20tension%20spider%20display%20stand%20system%20trade%20show%20booth%20seamless%20graphic%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod4&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=fabric%20tension%20spider%20display%20stand%20system%20trade%20show%20booth%20seamless%20graphic%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod4a&orientation=portrait"],
    badge: "Popüler",
    variants: [
      { label: "Boyut", options: ["3x2 m", "3x3 m", "4x3 m", "5x3 m", "6x3 m"] },
      { label: "Grafik", options: ["Kumaş Grafik Dahil", "Grafiksiz"] }
    ],
    features: ["Tension fabric teknoloji", "Yıkanabilir kumaş", "Hafif alüminyum iskelet", "Taşıma çantası"],
    inStock: true, fastDelivery: true, todayProduction: true
  },
  {
    id: "boru-pano",
    slug: "boru-pano",
    name: "Boru Pano Sistemi",
    category: "Kumaş Stand Sistemleri",
    categorySlug: "kumas-stand-sistemleri",
    usageAreas: ["fuar", "magaza", "otel-kongre"],
    shortDesc: "230 cm yüksekliğinde boru pano sistemi. Kumaş grafik ile profesyonel fuar ve tanıtım çözümü.",
    description: "Standart 230 cm yüksekliğinde boru pano sistemi. Alüminyum boru iskelet. Kumaş grafik ile mükemmel görüntü. Kolay kurulum ve söküm. Fuar, tanıtım ve showroom için ideal.",
    image: "https://readdy.ai/api/search-image?query=pipe%20and%20drape%20display%20system%20fabric%20panel%20exhibition%20booth%20aluminum%20tube%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod16&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=pipe%20and%20drape%20display%20system%20fabric%20panel%20exhibition%20booth%20aluminum%20tube%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod16a&orientation=portrait"],
    badge: "Stokta Var",
    variants: [
      { label: "Genişlik", options: ["1 m", "2 m", "3 m", "4 m", "5 m"] },
      { label: "Yükseklik", options: ["230 cm", "250 cm"] },
      { label: "Grafik", options: ["Kumaş Grafik Dahil", "Grafiksiz"] }
    ],
    features: ["230 cm standart yükseklik", "Alüminyum boru iskelet", "Kumaş grafik", "Kolay kurulum"],
    inStock: true, fastDelivery: false, todayProduction: false
  },
  {
    id: "backdrop-stand",
    slug: "backdrop-stand",
    name: "Backdrop Stand Sistemi",
    category: "Kumaş Stand Sistemleri",
    categorySlug: "kumas-stand-sistemleri",
    usageAreas: ["fuar", "otel-kongre", "magaza"],
    shortDesc: "Fotoğraf çekimi ve etkinlikler için backdrop stand sistemi. Kumaş veya vinil grafik seçeneği.",
    description: "Profesyonel backdrop stand sistemi. Fotoğraf çekimi, etkinlik ve fuar arka fon çözümü. Kumaş veya vinil grafik seçeneği. Ayarlanabilir genişlik ve yükseklik. Taşıma çantası dahil.",
    image: "https://readdy.ai/api/search-image?query=backdrop%20stand%20system%20photo%20booth%20event%20background%20display%20aluminum%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod17&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=backdrop%20stand%20system%20photo%20booth%20event%20background%20display%20aluminum%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod17a&orientation=portrait"],
    badge: "Etkinlik",
    variants: [
      { label: "Boyut", options: ["2x2 m", "3x2 m", "4x2 m", "5x2 m", "6x3 m"] },
      { label: "Grafik", options: ["Kumaş Grafik", "Vinil Grafik", "Grafiksiz"] }
    ],
    features: ["Ayarlanabilir boyut", "Kumaş/vinil seçeneği", "Taşıma çantası dahil", "Hızlı kurulum"],
    inStock: true, fastDelivery: true, todayProduction: false
  },

  // ── LİGHTBOX SİSTEMLERİ ──────────────────────────────────────────────────
  {
    id: "seg-lightbox",
    slug: "seg-lightbox",
    name: "SEG Lightbox Sistemi",
    category: "Lightbox Sistemleri",
    categorySlug: "lightbox-sistemleri",
    usageAreas: ["magaza", "otel-kongre", "fuar"],
    shortDesc: "100 cm modüler genişlik, 230 cm yükseklik. Tek ve çift taraflı LED aydınlatmalı SEG lightbox sistemleri.",
    description: "Modüler SEG lightbox sistemi. 100 cm genişlik modülleri ile istediğiniz boyuta ulaşın. 230 cm standart yükseklik. Tek veya çift taraflı LED aydınlatma.",
    image: "https://readdy.ai/api/search-image?query=SEG%20lightbox%20display%20system%20LED%20illuminated%20fabric%20graphic%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial%20signage&width=600&height=500&seq=prod3&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=SEG%20lightbox%20display%20system%20LED%20illuminated%20fabric%20graphic%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial%20signage&width=600&height=500&seq=prod3a&orientation=portrait"],
    badge: "Yeni",
    variants: [
      { label: "Genişlik", options: ["100 cm", "200 cm", "300 cm", "400 cm"] },
      { label: "Yükseklik", options: ["230 cm", "250 cm"] },
      { label: "Aydınlatma", options: ["Tek Taraflı LED", "Çift Taraflı LED"] }
    ],
    features: ["Modüler sistem", "Yüksek parlaklık LED", "Kumaş grafik", "Kolay kurulum"],
    inStock: true, fastDelivery: false, todayProduction: false
  },
  {
    id: "duvar-lightbox",
    slug: "duvar-lightbox",
    name: "Duvara Monte LED Lightbox",
    category: "Lightbox Sistemleri",
    categorySlug: "lightbox-sistemleri",
    usageAreas: ["magaza", "ofis", "otel-kongre"],
    shortDesc: "Duvara monte ince profilli LED lightbox. Mağaza, ofis ve otel lobisi için şık aydınlatmalı tabela çözümü.",
    description: "Ultra ince profilli duvara monte LED lightbox sistemi. Alüminyum çerçeve. Yüksek parlaklık LED aydınlatma. Kolay grafik değişimi. Mağaza, ofis ve otel lobisi için ideal.",
    image: "https://readdy.ai/api/search-image?query=wall%20mounted%20LED%20lightbox%20slim%20profile%20illuminated%20sign%20display%20aluminum%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod18&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=wall%20mounted%20LED%20lightbox%20slim%20profile%20illuminated%20sign%20display%20aluminum%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod18a&orientation=portrait"],
    badge: "Premium",
    variants: [
      { label: "Boyut", options: ["A2 (42x59 cm)", "A1 (59x84 cm)", "A0 (84x119 cm)", "50x70 cm", "70x100 cm", "100x150 cm"] },
      { label: "Profil Kalınlığı", options: ["3 cm", "5 cm"] },
      { label: "Aydınlatma", options: ["Tek Taraflı", "Çift Taraflı"] }
    ],
    features: ["Ultra ince profil", "Yüksek parlaklık LED", "Kolay grafik değişimi", "Alüminyum çerçeve"],
    inStock: true, fastDelivery: true, todayProduction: false
  },
  {
    id: "led-totem",
    slug: "led-totem",
    name: "LED Totem Tabela",
    category: "Lightbox Sistemleri",
    categorySlug: "lightbox-sistemleri",
    usageAreas: ["magaza", "otel-kongre", "fuar"],
    shortDesc: "Çift taraflı LED aydınlatmalı totem tabela. Mağaza girişi ve fuar alanları için göz alıcı çözüm.",
    description: "Profesyonel LED totem tabela sistemi. Çift taraflı aydınlatma. Alüminyum profil gövde. Ayaklı veya zemine monte seçeneği. Mağaza girişi, fuar ve kongre alanları için ideal.",
    image: "https://readdy.ai/api/search-image?query=LED%20totem%20display%20sign%20double%20sided%20illuminated%20freestanding%20aluminum%20white%20background%20clean%20studio%20product%20photography%20commercial%20signage&width=600&height=500&seq=prod19&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=LED%20totem%20display%20sign%20double%20sided%20illuminated%20freestanding%20aluminum%20white%20background%20clean%20studio%20product%20photography%20commercial%20signage&width=600&height=500&seq=prod19a&orientation=portrait"],
    badge: "Göz Alıcı",
    variants: [
      { label: "Boyut", options: ["60x160 cm", "70x180 cm", "80x200 cm"] },
      { label: "Montaj", options: ["Ayaklı (Zemin)", "Zemine Ankraj"] },
      { label: "Aydınlatma", options: ["Tek Taraflı LED", "Çift Taraflı LED"] }
    ],
    features: ["Çift taraflı aydınlatma", "Alüminyum profil gövde", "Ayaklı/ankraj seçeneği", "Yüksek parlaklık LED"],
    inStock: true, fastDelivery: false, todayProduction: false
  },
  {
    id: "manyetik-lightbox",
    slug: "manyetik-lightbox",
    name: "Manyetik Lightbox",
    category: "Lightbox Sistemleri",
    categorySlug: "lightbox-sistemleri",
    usageAreas: ["magaza", "ofis"],
    shortDesc: "Manyetik kapak sistemi ile ultra hızlı grafik değişimi. Mağaza ve ofis için pratik LED lightbox.",
    description: "Manyetik kapak sistemi ile saniyeler içinde grafik değişimi yapabileceğiniz LED lightbox. Ultra ince alüminyum profil. Yüksek parlaklık LED. Duvar montajı. Mağaza ve ofis için ideal.",
    image: "https://readdy.ai/api/search-image?query=magnetic%20lightbox%20LED%20display%20slim%20aluminum%20frame%20easy%20graphic%20change%20white%20background%20clean%20studio%20product%20photography%20commercial%20signage&width=600&height=500&seq=prod20&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=magnetic%20lightbox%20LED%20display%20slim%20aluminum%20frame%20easy%20graphic%20change%20white%20background%20clean%20studio%20product%20photography%20commercial%20signage&width=600&height=500&seq=prod20a&orientation=portrait"],
    badge: "Pratik",
    variants: [
      { label: "Boyut", options: ["A3", "A2", "A1", "A0", "50x70 cm", "70x100 cm"] },
      { label: "Renk", options: ["Gümüş", "Siyah"] }
    ],
    features: ["Manyetik kapak sistemi", "Saniyeler içinde grafik değişimi", "Ultra ince profil", "Yüksek parlaklık LED"],
    inStock: true, fastDelivery: true, todayProduction: false
  },

  // ── ÇERÇEVE VE POSTER SİSTEMLERİ ─────────────────────────────────────────
  {
    id: "rondo-cerceve",
    slug: "rondo-cerceve",
    name: "Rondo Çerçeve",
    category: "Çerçeve ve Poster Sistemleri",
    categorySlug: "cerceve-poster-sistemleri",
    usageAreas: ["magaza", "cafe-restoran", "ofis"],
    shortDesc: "A4, A3, 50x70, 70x100 boyutlarında premium rondo çerçeve. Mağaza, cafe ve ofis için şık sunum çözümü.",
    description: "Premium rondo çerçeve sistemi. Yuvarlak köşeli alüminyum profil. Kolay grafik değişimi. Mağaza, cafe, restoran ve ofis kullanımı için ideal.",
    image: "https://readdy.ai/api/search-image?query=round%20corner%20aluminum%20poster%20frame%20display%20system%20white%20background%20clean%20minimal%20studio%20product%20photography%20commercial%20signage&width=600&height=500&seq=prod5&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=round%20corner%20aluminum%20poster%20frame%20display%20system%20white%20background%20clean%20minimal%20studio%20product%20photography%20commercial%20signage&width=600&height=500&seq=prod5a&orientation=portrait"],
    badge: "Stokta Var",
    variants: [
      { label: "Boyut", options: ["A4 (21x29.7 cm)", "A3 (29.7x42 cm)", "50x70 cm", "70x100 cm"] },
      { label: "Montaj", options: ["Duvar Montajı", "Ayaklı"] },
      { label: "Renk", options: ["Gümüş", "Siyah", "Altın"] }
    ],
    features: ["Alüminyum profil", "Kolay grafik değişimi", "Yuvarlak köşe tasarım", "Çoklu renk seçeneği"],
    inStock: true, fastDelivery: true, todayProduction: false
  },
  {
    id: "snap-frame",
    slug: "snap-frame",
    name: "Alüminyum Snap Frame",
    category: "Çerçeve ve Poster Sistemleri",
    categorySlug: "cerceve-poster-sistemleri",
    usageAreas: ["magaza", "ofis", "cafe-restoran"],
    shortDesc: "25mm ve 32mm profil genişliğinde alüminyum snap frame. Kolay açılır kapanır mekanizma ile hızlı grafik değişimi.",
    description: "Profesyonel alüminyum snap frame sistemi. 25mm ve 32mm profil genişliği seçenekleri. Kolay açılır kapanır mekanizma. Hızlı grafik değişimi. Duvar montajı.",
    image: "https://readdy.ai/api/search-image?query=aluminum%20snap%20frame%20poster%20holder%20display%20frame%20click%20frame%20white%20background%20clean%20minimal%20studio%20product%20photography%20commercial%20signage&width=600&height=500&seq=prod12&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=aluminum%20snap%20frame%20poster%20holder%20display%20frame%20click%20frame%20white%20background%20clean%20minimal%20studio%20product%20photography%20commercial%20signage&width=600&height=500&seq=prod12a&orientation=portrait"],
    badge: "Stokta Var",
    variants: [
      { label: "Boyut", options: ["A4", "A3", "A2", "A1", "A0", "50x70 cm", "70x100 cm"] },
      { label: "Profil", options: ["25mm", "32mm"] },
      { label: "Renk", options: ["Gümüş", "Siyah", "Altın"] }
    ],
    features: ["Kolay açılır kapanır", "Hızlı grafik değişimi", "Alüminyum profil", "Duvar montajı"],
    inStock: true, fastDelivery: true, todayProduction: false
  },
  {
    id: "poster-tutucu",
    slug: "poster-tutucu",
    name: "Poster Tutucu & Askı Sistemi",
    category: "Çerçeve ve Poster Sistemleri",
    categorySlug: "cerceve-poster-sistemleri",
    usageAreas: ["magaza", "ofis", "cafe-restoran"],
    shortDesc: "Tavandan veya duvardan asılan poster tutucu sistemleri. Mağaza ve ofis için şık sunum çözümü.",
    description: "Profesyonel poster tutucu ve askı sistemi. Tavandan veya duvardan montaj. Alüminyum veya akrilik malzeme. Farklı boyut seçenekleri. Mağaza, ofis ve cafe için ideal.",
    image: "https://readdy.ai/api/search-image?query=poster%20hanger%20holder%20display%20system%20ceiling%20suspended%20aluminum%20acrylic%20white%20background%20clean%20studio%20product%20photography%20commercial%20signage&width=600&height=500&seq=prod21&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=poster%20hanger%20holder%20display%20system%20ceiling%20suspended%20aluminum%20acrylic%20white%20background%20clean%20studio%20product%20photography%20commercial%20signage&width=600&height=500&seq=prod21a&orientation=portrait"],
    badge: "Şık Tasarım",
    variants: [
      { label: "Boyut", options: ["A4", "A3", "A2", "A1", "50x70 cm", "70x100 cm"] },
      { label: "Malzeme", options: ["Alüminyum", "Akrilik"] },
      { label: "Montaj", options: ["Tavandan Askı", "Duvar Montajı"] }
    ],
    features: ["Tavandan/duvardan montaj", "Alüminyum veya akrilik", "Şık minimalist tasarım", "Kolay kurulum"],
    inStock: true, fastDelivery: true, todayProduction: false
  },

  // ── BROŞÜRLÜK VE SUNUM SİSTEMLERİ ────────────────────────────────────────
  {
    id: "zigzag-brosurlu",
    slug: "zigzag-brosurlu",
    name: "Zigzag Broşürlük",
    category: "Broşürlük ve Sunum Sistemleri",
    categorySlug: "brosurlu-sunum-sistemleri",
    usageAreas: ["ofis", "magaza", "cafe-restoran", "fuar"],
    shortDesc: "Çoklu cep seçenekli zigzag broşürlük. Masaüstü ve ayaklı modeller. Akrilik ve metal seçenekleri.",
    description: "Profesyonel zigzag broşürlük sistemi. Çoklu cep düzeni ile geniş sunum kapasitesi. Masaüstü veya ayaklı model. Akrilik veya metal malzeme.",
    image: "https://readdy.ai/api/search-image?query=zigzag%20brochure%20holder%20display%20stand%20acrylic%20metal%20multiple%20pockets%20white%20background%20clean%20studio%20product%20photography%20commercial%20office&width=600&height=500&seq=prod7&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=zigzag%20brochure%20holder%20display%20stand%20acrylic%20metal%20multiple%20pockets%20white%20background%20clean%20studio%20product%20photography%20commercial%20office&width=600&height=500&seq=prod7a&orientation=portrait"],
    badge: "Stokta Var",
    variants: [
      { label: "Cep Sayısı", options: ["3 Cep", "6 Cep", "9 Cep", "12 Cep"] },
      { label: "Tip", options: ["Masaüstü", "Ayaklı"] },
      { label: "Malzeme", options: ["Akrilik", "Metal"] }
    ],
    features: ["Çoklu cep düzeni", "Masaüstü/ayaklı seçenek", "Akrilik veya metal", "Kolay montaj"],
    inStock: true, fastDelivery: true, todayProduction: false
  },
  {
    id: "akrilik-brosurlu",
    slug: "akrilik-brosurlu",
    name: "Akrilik Broşürlük",
    category: "Broşürlük ve Sunum Sistemleri",
    categorySlug: "brosurlu-sunum-sistemleri",
    usageAreas: ["ofis", "magaza", "cafe-restoran"],
    shortDesc: "Şeffaf akrilik broşürlük. A4, A5, DL boyutlarında. Masaüstü ve duvar montajlı seçenekler.",
    description: "Şeffaf akrilik broşürlük sistemi. A4, A5 ve DL boyut seçenekleri. Masaüstü veya duvar montajlı. Tek veya çok katlı. Ofis, mağaza ve cafe için ideal.",
    image: "https://readdy.ai/api/search-image?query=acrylic%20brochure%20holder%20display%20transparent%20clear%20literature%20rack%20white%20background%20clean%20studio%20product%20photography%20commercial%20office&width=600&height=500&seq=prod22&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=acrylic%20brochure%20holder%20display%20transparent%20clear%20literature%20rack%20white%20background%20clean%20studio%20product%20photography%20commercial%20office&width=600&height=500&seq=prod22a&orientation=portrait"],
    badge: "Şeffaf",
    variants: [
      { label: "Boyut", options: ["A4", "A5", "DL (1/3 A4)"] },
      { label: "Kat Sayısı", options: ["1 Katlı", "2 Katlı", "3 Katlı"] },
      { label: "Montaj", options: ["Masaüstü", "Duvar Montajı"] }
    ],
    features: ["Şeffaf akrilik", "Çoklu boyut seçeneği", "Masaüstü/duvar montajı", "Dayanıklı yapı"],
    inStock: true, fastDelivery: true, todayProduction: true
  },
  {
    id: "doner-brosurlu",
    slug: "doner-brosurlu",
    name: "Döner Broşür Standı",
    category: "Broşürlük ve Sunum Sistemleri",
    categorySlug: "brosurlu-sunum-sistemleri",
    usageAreas: ["magaza", "ofis", "fuar"],
    shortDesc: "360° döner broşür standı. Çok sayıda broşür ve katalog için geniş sunum kapasitesi.",
    description: "360° döner broşür standı. Metal gövde. Çok sayıda cep ile geniş sunum kapasitesi. Ayaklı veya masaüstü model. Mağaza, ofis ve fuar için ideal.",
    image: "https://readdy.ai/api/search-image?query=rotating%20brochure%20stand%20display%20360%20degree%20metal%20multiple%20pockets%20white%20background%20clean%20studio%20product%20photography%20commercial%20office&width=600&height=500&seq=prod23&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=rotating%20brochure%20stand%20display%20360%20degree%20metal%20multiple%20pockets%20white%20background%20clean%20studio%20product%20photography%20commercial%20office&width=600&height=500&seq=prod23a&orientation=portrait"],
    badge: "Geniş Kapasite",
    variants: [
      { label: "Cep Sayısı", options: ["12 Cep", "24 Cep", "36 Cep"] },
      { label: "Tip", options: ["Ayaklı", "Masaüstü"] }
    ],
    features: ["360° döner yapı", "Metal gövde", "Geniş sunum kapasitesi", "Ayaklı/masaüstü seçenek"],
    inStock: true, fastDelivery: false, todayProduction: false
  },

  // ── DIŞ MEKAN REKLAM SİSTEMLERİ ──────────────────────────────────────────
  {
    id: "a-pano",
    slug: "a-pano",
    name: "A Pano (Kaldırım Panosu)",
    category: "Dış Mekan Reklam Sistemleri",
    categorySlug: "dis-mekan-reklam-sistemleri",
    usageAreas: ["dis-mekan", "magaza"],
    shortDesc: "Rüzgar dayanıklı, su geçirmez A pano ve kaldırım panoları. Dış mekan reklam için güçlü çözüm.",
    description: "Profesyonel A pano ve kaldırım panosu sistemleri. Galvanizli çelik veya alüminyum gövde. Rüzgar dayanıklı tasarım. Su geçirmez. Kolay grafik değişimi.",
    image: "https://readdy.ai/api/search-image?query=outdoor%20A%20frame%20pavement%20sign%20board%20display%20stand%20white%20background%20clean%20studio%20product%20photography%20commercial%20advertising%20sidewalk&width=600&height=500&seq=prod6&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=outdoor%20A%20frame%20pavement%20sign%20board%20display%20stand%20white%20background%20clean%20studio%20product%20photography%20commercial%20advertising%20sidewalk&width=600&height=500&seq=prod6a&orientation=portrait"],
    badge: "Dayanıklı",
    variants: [
      { label: "Boyut", options: ["A1 (59x84 cm)", "A0 (84x119 cm)", "Özel Boyut"] },
      { label: "Malzeme", options: ["Alüminyum", "Galvanizli Çelik"] },
      { label: "Grafik", options: ["Grafik Dahil", "Grafiksiz"] }
    ],
    features: ["Rüzgar dayanıklı", "Su geçirmez", "Galvanizli çelik/alüminyum", "Kolay grafik değişimi"],
    inStock: true, fastDelivery: false, todayProduction: false
  },
  {
    id: "yelken-bayrak",
    slug: "yelken-bayrak",
    name: "Yelken Bayrak",
    category: "Dış Mekan Reklam Sistemleri",
    categorySlug: "dis-mekan-reklam-sistemleri",
    usageAreas: ["dis-mekan", "fuar"],
    shortDesc: "Rüzgar dayanıklı yelken bayrak sistemleri. Dış mekan etkinlik ve mağaza önü için göz alıcı reklam çözümü.",
    description: "Profesyonel yelken bayrak sistemi. Fiber veya alüminyum direk. Rüzgar dayanıklı kumaş. Zemin çivisi, araba tabanı veya su torbası seçenekleri.",
    image: "https://readdy.ai/api/search-image?query=feather%20flag%20banner%20outdoor%20advertising%20display%20system%20white%20background%20clean%20studio%20product%20photography%20commercial%20event%20marketing&width=600&height=500&seq=prod8&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=feather%20flag%20banner%20outdoor%20advertising%20display%20system%20white%20background%20clean%20studio%20product%20photography%20commercial%20event%20marketing&width=600&height=500&seq=prod8a&orientation=portrait"],
    badge: "Popüler",
    variants: [
      { label: "Boyut", options: ["Küçük (2.5 m)", "Orta (3.5 m)", "Büyük (4.5 m)", "XL (5.5 m)"] },
      { label: "Taban", options: ["Zemin Çivisi", "Araba Tabanı", "Su Torbası", "Çapraz Taban"] },
      { label: "Grafik", options: ["Grafik Dahil", "Grafiksiz"] }
    ],
    features: ["Rüzgar dayanıklı kumaş", "Fiber/alüminyum direk", "Çoklu taban seçeneği", "Yıkanabilir kumaş"],
    inStock: true, fastDelivery: true, todayProduction: true
  },
  {
    id: "ruzgar-pano",
    slug: "ruzgar-pano",
    name: "Rüzgar Dayanıklı Pano",
    category: "Dış Mekan Reklam Sistemleri",
    categorySlug: "dis-mekan-reklam-sistemleri",
    usageAreas: ["dis-mekan"],
    shortDesc: "Güçlü rüzgara dayanıklı dış mekan panosu. Zemine ankraj sistemi ile sabit ve güvenli kullanım.",
    description: "Güçlü rüzgara dayanıklı dış mekan panosu. Galvanizli çelik gövde. Zemine ankraj sistemi. Su geçirmez grafik yüzeyi. Uzun ömürlü dış mekan kullanımı için tasarlanmış.",
    image: "https://readdy.ai/api/search-image?query=wind%20resistant%20outdoor%20display%20sign%20board%20galvanized%20steel%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial%20advertising&width=600&height=500&seq=prod24&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=wind%20resistant%20outdoor%20display%20sign%20board%20galvanized%20steel%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial%20advertising&width=600&height=500&seq=prod24a&orientation=portrait"],
    badge: "Güçlü",
    variants: [
      { label: "Boyut", options: ["70x100 cm", "100x150 cm", "120x180 cm"] },
      { label: "Montaj", options: ["Zemine Ankraj", "Duvara Montaj"] }
    ],
    features: ["Güçlü rüzgar dayanımı", "Galvanizli çelik gövde", "Zemine ankraj sistemi", "Su geçirmez yüzey"],
    inStock: true, fastDelivery: false, todayProduction: false
  },

  // ── FUAR VE TANITIM SİSTEMLERİ ────────────────────────────────────────────
  {
    id: "moduler-fuar-standi",
    slug: "moduler-fuar-standi",
    name: "Modüler Fuar Standı",
    category: "Fuar ve Tanıtım Sistemleri",
    categorySlug: "fuar-tanitim-sistemleri",
    usageAreas: ["fuar", "otel-kongre"],
    shortDesc: "Özelleştirilebilir modüler fuar standı sistemleri. Truss, lightbox ve kumaş panel kombinasyonları.",
    description: "Profesyonel modüler fuar standı sistemleri. Truss, lightbox ve kumaş panel kombinasyonları ile tam özelleştirme. Kurulum ekibi desteği. Türkiye geneli teslimat ve kurulum.",
    image: "https://readdy.ai/api/search-image?query=modular%20exhibition%20booth%20trade%20show%20stand%20system%20professional%20display%20truss%20lightbox%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod9&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=modular%20exhibition%20booth%20trade%20show%20stand%20system%20professional%20display%20truss%20lightbox%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod9a&orientation=portrait"],
    badge: "Özel Üretim",
    variants: [
      { label: "Alan", options: ["9 m² (3x3)", "12 m² (3x4)", "18 m² (3x6)", "Özel Boyut"] },
      { label: "Sistem", options: ["Truss Sistem", "Alüminyum Profil", "Karma Sistem"] }
    ],
    features: ["Tam özelleştirme", "Kurulum desteği", "Truss/profil seçeneği", "Türkiye geneli teslimat"],
    inStock: false, fastDelivery: false, todayProduction: false
  },
  {
    id: "tanitim-masasi",
    slug: "tanitim-masasi",
    name: "Tanıtım Masası",
    category: "Fuar ve Tanıtım Sistemleri",
    categorySlug: "fuar-tanitim-sistemleri",
    usageAreas: ["fuar", "otel-kongre", "magaza"],
    shortDesc: "Fuar ve etkinlikler için katlanabilir tanıtım masası. Kumaş örtü ve taşıma çantası dahil.",
    description: "Profesyonel katlanabilir tanıtım masası. Hafif alüminyum iskelet. Kumaş örtü ile markalı görünüm. Taşıma çantası dahil. Fuar, kongre ve etkinlikler için ideal.",
    image: "https://readdy.ai/api/search-image?query=folding%20promotion%20table%20display%20trade%20show%20event%20aluminum%20frame%20fabric%20cover%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod25&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=folding%20promotion%20table%20display%20trade%20show%20event%20aluminum%20frame%20fabric%20cover%20white%20background%20clean%20studio%20product%20photography%20commercial&width=600&height=500&seq=prod25a&orientation=portrait"],
    badge: "Pratik",
    variants: [
      { label: "Boyut", options: ["60x120 cm", "60x180 cm", "60x240 cm"] },
      { label: "Örtü", options: ["Kumaş Örtü Dahil", "Örtüsüz"] },
      { label: "Baskı", options: ["Baskılı Örtü", "Düz Renk Örtü"] }
    ],
    features: ["Katlanabilir tasarım", "Hafif alüminyum iskelet", "Kumaş örtü dahil", "Taşıma çantası"],
    inStock: true, fastDelivery: true, todayProduction: false
  },
  {
    id: "truss-sistem",
    slug: "truss-sistem",
    name: "Truss Sistem",
    category: "Fuar ve Tanıtım Sistemleri",
    categorySlug: "fuar-tanitim-sistemleri",
    usageAreas: ["fuar", "otel-kongre"],
    shortDesc: "Alüminyum truss sistem. Büyük fuar standları ve sahne yapıları için güçlü ve esnek çözüm.",
    description: "Profesyonel alüminyum truss sistem. Büyük fuar standları, sahne yapıları ve etkinlik kurulumları için ideal. Farklı profil seçenekleri. Kurulum ekibi desteği.",
    image: "https://readdy.ai/api/search-image?query=aluminum%20truss%20system%20exhibition%20stage%20structure%20display%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial%20event&width=600&height=500&seq=prod26&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=aluminum%20truss%20system%20exhibition%20stage%20structure%20display%20frame%20white%20background%20clean%20studio%20product%20photography%20commercial%20event&width=600&height=500&seq=prod26a&orientation=portrait"],
    badge: "Endüstriyel",
    variants: [
      { label: "Profil", options: ["F32 (32x32 cm)", "F34 (34x34 cm)", "F44 (44x44 cm)"] },
      { label: "Uzunluk", options: ["0.5 m", "1 m", "2 m", "3 m", "Özel"] }
    ],
    features: ["Alüminyum yapı", "Yüksek yük kapasitesi", "Modüler sistem", "Kurulum desteği"],
    inStock: true, fastDelivery: false, todayProduction: false
  },

  // ── AHŞAP VE DEKORATİF ÜRÜNLER ────────────────────────────────────────────
  {
    id: "ahsap-a-pano",
    slug: "ahsap-a-pano",
    name: "Ahşap A Pano",
    category: "Ahşap ve Dekoratif Ürünler",
    categorySlug: "ahsap-dekoratif-urunler",
    usageAreas: ["cafe-restoran", "magaza"],
    shortDesc: "Doğal ahşap A pano ve şövale sistemleri. Cafe, restoran ve butik mağazalar için şık dekoratif çözüm.",
    description: "Doğal ahşap A pano ve şövale sistemleri. Cafe, restoran ve butik mağazalar için şık dekoratif çözüm. Tebeşir veya marker ile yazılabilir yüzey.",
    image: "https://readdy.ai/api/search-image?query=wooden%20A%20frame%20chalkboard%20sign%20display%20stand%20natural%20wood%20white%20background%20clean%20studio%20product%20photography%20commercial%20cafe%20restaurant&width=600&height=500&seq=prod10&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=wooden%20A%20frame%20chalkboard%20sign%20display%20stand%20natural%20wood%20white%20background%20clean%20studio%20product%20photography%20commercial%20cafe%20restaurant&width=600&height=500&seq=prod10a&orientation=portrait"],
    badge: "Dekoratif",
    variants: [
      { label: "Boyut", options: ["Küçük (40x60 cm)", "Orta (50x70 cm)", "Büyük (60x90 cm)"] },
      { label: "Yüzey", options: ["Tebeşir Yüzey", "Marker Yüzey", "Düz Ahşap"] },
      { label: "Renk", options: ["Doğal Ahşap", "Siyah Boyalı", "Beyaz Boyalı"] }
    ],
    features: ["Doğal ahşap", "Tebeşir/marker yüzey", "Şık dekoratif tasarım", "Farklı boyut seçenekleri"],
    inStock: true, fastDelivery: true, todayProduction: false
  },
  {
    id: "menu-pano",
    slug: "menu-pano",
    name: "Menü Panosu",
    category: "Ahşap ve Dekoratif Ürünler",
    categorySlug: "ahsap-dekoratif-urunler",
    usageAreas: ["cafe-restoran"],
    shortDesc: "Cafe ve restoran için ahşap ve metal menü panoları. Tebeşir, marker veya değiştirilebilir menü kartı seçenekleri.",
    description: "Cafe ve restoran için profesyonel menü panosu sistemleri. Ahşap veya metal malzeme. Tebeşir, marker veya değiştirilebilir menü kartı seçenekleri. Duvar montajı veya ayaklı.",
    image: "https://readdy.ai/api/search-image?query=menu%20board%20display%20cafe%20restaurant%20wooden%20metal%20chalkboard%20white%20background%20clean%20studio%20product%20photography%20commercial%20hospitality&width=600&height=500&seq=prod27&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=menu%20board%20display%20cafe%20restaurant%20wooden%20metal%20chalkboard%20white%20background%20clean%20studio%20product%20photography%20commercial%20hospitality&width=600&height=500&seq=prod27a&orientation=portrait"],
    badge: "Cafe & Restoran",
    variants: [
      { label: "Malzeme", options: ["Ahşap", "Metal", "Karma"] },
      { label: "Yüzey", options: ["Tebeşir Yüzey", "Marker Yüzey", "Menü Kartı Sistemi"] },
      { label: "Montaj", options: ["Duvar Montajı", "Ayaklı"] }
    ],
    features: ["Ahşap veya metal", "Tebeşir/marker/kart seçeneği", "Duvar/ayaklı montaj", "Şık tasarım"],
    inStock: true, fastDelivery: true, todayProduction: false
  },
  {
    id: "kursu",
    slug: "kursu",
    name: "Kürsü & Konuşmacı Standı",
    category: "Ahşap ve Dekoratif Ürünler",
    categorySlug: "ahsap-dekoratif-urunler",
    usageAreas: ["otel-kongre", "ofis"],
    shortDesc: "Kongre ve seminerler için ahşap veya akrilik kürsü. Logo baskısı ve LED aydınlatma seçenekleri.",
    description: "Profesyonel kürsü ve konuşmacı standı. Ahşap veya akrilik malzeme. Logo baskısı seçeneği. LED aydınlatma. Kongre, seminer ve kurumsal etkinlikler için ideal.",
    image: "https://readdy.ai/api/search-image?query=podium%20lectern%20speaker%20stand%20wooden%20acrylic%20congress%20seminar%20white%20background%20clean%20studio%20product%20photography%20commercial%20event&width=600&height=500&seq=prod28&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=podium%20lectern%20speaker%20stand%20wooden%20acrylic%20congress%20seminar%20white%20background%20clean%20studio%20product%20photography%20commercial%20event&width=600&height=500&seq=prod28a&orientation=portrait"],
    badge: "Kurumsal",
    variants: [
      { label: "Malzeme", options: ["Ahşap", "Akrilik", "Metal"] },
      { label: "Baskı", options: ["Logo Baskılı", "Baskısız"] },
      { label: "Aydınlatma", options: ["LED Aydınlatmalı", "Aydınlatmasız"] }
    ],
    features: ["Ahşap/akrilik/metal seçeneği", "Logo baskısı", "LED aydınlatma", "Kurumsal tasarım"],
    inStock: true, fastDelivery: false, todayProduction: false
  },

  // ── AKSESUARLAR ───────────────────────────────────────────────────────────
  {
    id: "tasima-cantasi",
    slug: "tasima-cantasi",
    name: "Taşıma Çantası",
    category: "Aksesuarlar",
    categorySlug: "aksesuarlar",
    usageAreas: ["fuar", "magaza"],
    shortDesc: "Stand ve banner sistemleri için özel taşıma çantaları. Tekerlekli ve omuz askılı seçenekler.",
    description: "Stand ve banner sistemleri için özel üretim taşıma çantaları. Tekerlekli veya omuz askılı seçenekler. Dayanıklı naylon malzeme. Farklı boyut seçenekleri.",
    image: "https://readdy.ai/api/search-image?query=carrying%20bag%20case%20display%20stand%20banner%20transport%20nylon%20wheeled%20white%20background%20clean%20studio%20product%20photography%20commercial%20accessories&width=600&height=500&seq=prod29&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=carrying%20bag%20case%20display%20stand%20banner%20transport%20nylon%20wheeled%20white%20background%20clean%20studio%20product%20photography%20commercial%20accessories&width=600&height=500&seq=prod29a&orientation=portrait"],
    badge: "Aksesuar",
    variants: [
      { label: "Tip", options: ["Omuz Askılı", "Tekerlekli", "Sırt Çantası"] },
      { label: "Boyut", options: ["Küçük", "Orta", "Büyük", "XL"] }
    ],
    features: ["Dayanıklı naylon", "Tekerlekli/omuz askılı", "Farklı boyut seçenekleri", "Koruyucu iç astar"],
    inStock: true, fastDelivery: true, todayProduction: true
  },
  {
    id: "led-guc-kaynagi",
    slug: "led-guc-kaynagi",
    name: "LED Güç Kaynağı",
    category: "Aksesuarlar",
    categorySlug: "aksesuarlar",
    usageAreas: ["magaza", "ofis"],
    shortDesc: "Lightbox ve LED display sistemleri için yedek güç kaynakları. Farklı watt seçenekleri.",
    description: "Lightbox ve LED display sistemleri için yedek güç kaynakları. 12V ve 24V seçenekleri. Farklı watt kapasiteleri. CE sertifikalı. Tüm lightbox sistemlerimizle uyumlu.",
    image: "https://readdy.ai/api/search-image?query=LED%20power%20supply%20driver%20lightbox%20display%20accessory%20white%20background%20clean%20studio%20product%20photography%20commercial%20electronics&width=600&height=500&seq=prod30&orientation=portrait",
    images: ["https://readdy.ai/api/search-image?query=LED%20power%20supply%20driver%20lightbox%20display%20accessory%20white%20background%20clean%20studio%20product%20photography%20commercial%20electronics&width=600&height=500&seq=prod30a&orientation=portrait"],
    badge: "Yedek Parça",
    variants: [
      { label: "Voltaj", options: ["12V", "24V"] },
      { label: "Güç", options: ["30W", "60W", "100W", "150W", "200W"] }
    ],
    features: ["CE sertifikalı", "12V/24V seçeneği", "Farklı watt kapasiteleri", "Tüm sistemlerle uyumlu"],
    inStock: true, fastDelivery: true, todayProduction: false
  }
];

export const featuredProducts = products.slice(0, 6);
