import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=professional%20exhibition%20trade%20show%20display%20systems%20stand%20lightbox%20banner%20modern%20industrial%20manufacturer%20facility%20clean%20bright%20commercial%20photography%20wide%20angle%20dramatic%20lighting%20blue%20accent&width=1920&height=1080&seq=hero1&orientation=landscape"
          alt="Display Sistemleri Üretim"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1F44]/90 via-[#0A1F44]/70 to-[#0A1F44]/30" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 pt-24 pb-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-[#E63329] rounded-full animate-pulse" />
            Türkiye&apos;nin Üretici Gücü
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
            Display Sistemlerinde
            <span className="block text-[#E63329]">Üretici Gücü</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-10 max-w-2xl">
            Türkiye geneli hızlı üretim, yüksek stok ve profesyonel çözümler.
            Stand, lightbox, çerçeve ve reklam sistemlerinde üretici firmadan doğrudan alım.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <Link
              to="/urunler"
              className="inline-flex items-center justify-center gap-2 bg-[#E63329] text-white px-8 py-4 rounded-xl text-base font-bold hover:bg-red-700 transition-all duration-200 whitespace-nowrap"
            >
              <i className="ri-grid-line" />
              Ürünleri İncele
            </Link>
            <a
              href="https://wa.me/905315713333?text=Merhaba%2C%20Display%20%C3%9Cr%C3%BCnler%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-xl text-base font-bold hover:bg-[#1ebe5d] transition-all duration-200 whitespace-nowrap"
            >
              <i className="ri-whatsapp-line" />
              WhatsApp Teklif Al
            </a>
          </div>

          <div className="flex flex-wrap gap-8">
            {[
              { value: "2000+", label: "Mutlu Müşteri" },
              { value: "15+", label: "Yıllık Deneyim" },
              { value: "50+", label: "Ürün Çeşidi" },
              { value: "81 İl", label: "Teslimat" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl md:text-3xl font-black text-white">{stat.value}</p>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "ri-time-line", text: "2-5 Gün Üretim" },
              { icon: "ri-truck-line", text: "Türkiye Geneli Teslimat" },
              { icon: "ri-building-2-line", text: "Üretici Firma" },
              { icon: "ri-shield-check-line", text: "Yedek Parça Garantisi" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#E63329]/20">
                  <i className={`${item.icon} text-[#E63329] text-sm`} />
                </div>
                <span className="text-sm font-semibold text-white whitespace-nowrap">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
