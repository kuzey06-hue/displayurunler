import { Link } from "react-router-dom";

export default function CtaSection() {
  return (
    <section className="py-20 bg-[#0A1F44] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E63329] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#E63329] rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full mb-8">
          <i className="ri-whatsapp-line text-[#25D366]" />
          Hızlı Teklif Sistemi
        </div>

        <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
          Projeniz İçin Hemen
          <span className="text-[#E63329]"> Teklif Alın</span>
        </h2>

        <p className="text-gray-300 text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          WhatsApp üzerinden saniyeler içinde teklif alın. Uzman ekibimiz en kısa sürede size dönüş yapacak.
          Türkiye geneli üretim ve teslimat garantisi.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="https://wa.me/905001234567?text=Merhaba%2C%20Display%20%C3%9Cr%C3%BCnler%20hakk%C4%B1nda%20teklif%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-xl text-base font-bold hover:bg-[#1ebe5d] transition-all whitespace-nowrap"
          >
            <i className="ri-whatsapp-line text-xl" />
            WhatsApp ile Teklif Al
          </a>
          <Link
            to="/urunler"
            className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white px-8 py-4 rounded-xl text-base font-bold hover:bg-white/20 transition-all whitespace-nowrap"
          >
            <i className="ri-grid-line" />
            Ürün Kataloğunu İncele
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {[
            { icon: "ri-time-line", text: "2-5 Gün Üretim" },
            { icon: "ri-truck-line", text: "Türkiye Geneli Teslimat" },
            { icon: "ri-shield-check-line", text: "Yedek Parça Garantisi" },
            { icon: "ri-customer-service-line", text: "7/24 WhatsApp Destek" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-gray-300 text-sm">
              <i className={`${item.icon} text-[#E63329]`} />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
