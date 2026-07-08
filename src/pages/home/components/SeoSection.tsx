import { Link } from "react-router-dom";

const seoItems = [
  { city: "İstanbul", title: "İstanbul Örümcek Stand Çözümleri", desc: "İstanbul'daki fuar ve etkinlikler için profesyonel örümcek stand sistemleri. Üretici firmadan doğrudan alım, hızlı teslimat.", slug: "istanbul-orumcek-stand-cozumleri", icon: "ri-building-4-line" },
  { city: "Ankara", title: "Ankara Roll Up Banner Üretimi", desc: "Ankara'da roll up banner ihtiyacınız için 2-5 gün üretim süresi, yüksek baskı kalitesi ve rekabetçi fiyatlar.", slug: "ankara-roll-up-banner-uretimi", icon: "ri-government-line" },
  { city: "İzmir", title: "İzmir Fuar Stand Sistemleri", desc: "İzmir'deki fuarlar için modüler fuar stand sistemleri. Truss, lightbox ve kumaş panel kombinasyonları.", slug: "izmir-fuar-stand-sistemleri", icon: "ri-anchor-line" },
  { city: "Bursa", title: "Bursa Kumaş Stand Sistemleri", desc: "Bursa'daki işletmeler için tension fabric teknolojisi ile kırışıksız, pürüzsüz görüntü kalitesi.", slug: "bursa-kumas-stand-sistemleri", icon: "ri-leaf-line" },
  { city: "Antalya", title: "Antalya Dış Mekan Reklam Sistemleri", desc: "Antalya'nın iklim koşullarına uygun dış mekan reklam sistemleri. Yelken bayrak, A pano ve su geçirmez çözümler.", slug: "antalya-dis-mekan-reklam-sistemleri", icon: "ri-sun-line" },
  { city: "Konya", title: "Konya Lightbox Tabela Sistemleri", desc: "Konya'daki mağaza ve işletmeler için SEG lightbox ve LED aydınlatmalı tabela sistemleri.", slug: "lightbox-tabela-nedir", icon: "ri-lightbulb-line" },
];

export default function SeoSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-3">Türkiye Geneli Hizmet</p>
          <h2 className="text-3xl md:text-4xl font-black text-[#0A1F44] mb-4">Şehrinize Özel Display Çözümleri</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm md:text-base">
            İstanbul, Ankara, İzmir ve Türkiye&apos;nin dört bir yanına hızlı üretim ve teslimat.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {seoItems.map((item) => (
            <Link
              key={item.city}
              to={`/blog/${item.slug}`}
              className="group flex gap-4 p-5 rounded-xl border border-gray-100 hover:border-[#E63329]/30 hover:bg-red-50/30 transition-all duration-200 cursor-pointer"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-50 group-hover:bg-[#E63329] transition-colors flex-shrink-0">
                <i className={`${item.icon} text-[#E63329] group-hover:text-white transition-colors`} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#E63329] mb-1">{item.city}</p>
                <h3 className="text-sm font-bold text-[#0A1F44] group-hover:text-[#E63329] transition-colors mb-1 leading-tight">{item.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
