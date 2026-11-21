import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import WhatsAppFloat from "@/components/feature/WhatsAppFloat";
import { useSeo } from "@/lib/seo";

const values = [
  { icon: "ri-building-2-line", title: "Üretici Firma", desc: "Aracısız, doğrudan üretici olarak en rekabetçi fiyatları sunuyoruz. Kendi fabrikamızda üretim yapıyoruz." },
  { icon: "ri-time-line", title: "Hızlı Üretim", desc: "2-5 iş günü üretim süresi ile acil ihtiyaçlarınızı karşılıyoruz. Stokta bulunan ürünler aynı gün kargo." },
  { icon: "ri-shield-check-line", title: "Kalite Garantisi", desc: "Tüm ürünlerimiz için 1 yıl üretici garantisi. LED sistemlerde 2 yıl garanti. Yedek parça desteği." },
  { icon: "ri-truck-line", title: "Türkiye Geneli Teslimat", desc: "81 ile hızlı kargo ile teslimat. Büyük ve ağır ürünler için özel nakliye çözümleri." },
  { icon: "ri-customer-service-line", title: "7/24 Destek", desc: "WhatsApp üzerinden 7/24 teknik destek ve satış danışmanlığı. Uzman ekibimiz her zaman yanınızda." },
  { icon: "ri-recycle-line", title: "Sürdürülebilirlik", desc: "Çevre dostu üretim süreçleri ve geri dönüştürülebilir malzemeler kullanıyoruz." },
];

const team = [
  { name: "Ahmet Kaya", role: "Genel Müdür", image: "https://readdy.ai/api/search-image?query=professional%20Turkish%20business%20man%20CEO%20portrait%20corporate%20headshot%20confident%20smile%20neutral%20background%20high%20quality%20photography%20formal%20suit&width=300&height=300&seq=team1&orientation=squarish", desc: "15 yıllık display sistemleri sektörü deneyimi." },
  { name: "Fatma Demir", role: "Üretim Müdürü", image: "https://readdy.ai/api/search-image?query=professional%20Turkish%20businesswoman%20production%20manager%20portrait%20corporate%20headshot%20confident%20smile%20neutral%20background%20high%20quality%20photography%20formal&width=300&height=300&seq=team2&orientation=squarish", desc: "Üretim süreçleri ve kalite kontrol uzmanı." },
  { name: "Mehmet Yılmaz", role: "Satış Direktörü", image: "https://readdy.ai/api/search-image?query=professional%20Turkish%20business%20man%20sales%20director%20portrait%20corporate%20headshot%20confident%20smile%20neutral%20background%20high%20quality%20photography%20formal%20suit&width=300&height=300&seq=team3&orientation=squarish", desc: "Kurumsal satış ve müşteri ilişkileri yönetimi." },
  { name: "Zeynep Arslan", role: "Tasarım Direktörü", image: "https://readdy.ai/api/search-image?query=professional%20Turkish%20businesswoman%20design%20director%20portrait%20corporate%20headshot%20confident%20smile%20neutral%20background%20high%20quality%20photography%20creative&width=300&height=300&seq=team4&orientation=squarish", desc: "Grafik tasarım ve ürün geliştirme uzmanı." },
];

export default function AboutPage() {
  useSeo({
    title: "Hakkımızda",
    description: "Display Ürünler, Türkiye geneli hizmet veren display sistemleri üreticisidir. Üretim gücümüz, kalite anlayışımız ve hızlı teslimat sürecimiz hakkında bilgi alın.",
    path: "/hakkimizda",
  });
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="relative bg-[#0A1F44] py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src="https://readdy.ai/api/search-image?query=modern%20industrial%20manufacturing%20facility%20display%20systems%20production%20clean%20bright%20professional%20wide%20angle%20photography%20commercial&width=1920&height=600&seq=about-hero&orientation=landscape" alt="Üretim Tesisi" className="w-full h-full object-cover object-top" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 text-center">
            <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-4">Hakkımızda</p>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
              Türkiye&apos;nin Güvenilir
              <span className="block text-[#E63329]">Display Sistemleri Üreticisi</span>
            </h1>
            <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              15 yılı aşkın deneyimimizle stand, lightbox, çerçeve ve reklam sistemleri üretiminde Türkiye&apos;nin önde gelen üreticisiyiz.
            </p>
          </div>
        </div>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-4">Hikayemiz</p>
                <h2 className="text-3xl md:text-4xl font-black text-[#0A1F44] mb-6">2009&apos;dan Bu Yana Üretiyoruz</h2>
                <div className="space-y-4 text-gray-600 text-sm md:text-base leading-relaxed">
                  <p>Display Ürünler, 2009 yılında İstanbul&apos;da küçük bir atölye olarak kuruldu. Bugün Türkiye&apos;nin en büyük display sistemleri üreticilerinden biri haline geldik.</p>
                  <p><strong className="text-[#0A1F44]">Örümcek stand</strong>, <strong className="text-[#0A1F44]">roll up banner</strong>, <strong className="text-[#0A1F44]">lightbox tabela</strong>, <strong className="text-[#0A1F44]">kumaş stand</strong> ve <strong className="text-[#0A1F44]">reklam standı</strong> üretiminde Türkiye genelinde 2000&apos;den fazla müşteriye hizmet veriyoruz.</p>
                  <p>Kendi üretim tesisimizde, son teknoloji makinelerle üretim yapıyoruz. Aracısız, doğrudan üretici olarak en rekabetçi fiyatları sunuyor, 2-5 gün içinde Türkiye&apos;nin her yerine teslimat yapıyoruz.</p>
                </div>
                <div className="mt-8">
                  <a href="https://wa.me/905001234567?text=Merhaba%2C%20Display%20%C3%9Cr%C3%BCnler%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#E63329] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-red-700 transition-colors whitespace-nowrap">
                    <i className="ri-whatsapp-line" />Bizimle İletişime Geçin
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden" style={{ height: "250px" }}>
                  <img src="https://readdy.ai/api/search-image?query=modern%20display%20stand%20manufacturing%20factory%20production%20line%20workers%20clean%20industrial%20facility%20professional%20photography%20commercial&width=400&height=500&seq=about1&orientation=portrait" alt="Üretim Tesisi" className="w-full h-full object-cover object-top" />
                </div>
                <div className="rounded-2xl overflow-hidden mt-8" style={{ height: "250px" }}>
                  <img src="https://readdy.ai/api/search-image?query=professional%20exhibition%20display%20stand%20showroom%20product%20presentation%20modern%20interior%20clean%20bright%20commercial%20photography&width=400&height=500&seq=about2&orientation=portrait" alt="Showroom" className="w-full h-full object-cover object-top" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#FFF8F8]">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-3">Değerlerimiz</p>
              <h2 className="text-3xl md:text-4xl font-black text-[#0A1F44]">Neden Display Ürünler?</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((v) => (
                <div key={v.title} className="bg-white rounded-2xl p-6 border border-gray-100">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-50 mb-4">
                    <i className={`${v.icon} text-[#E63329] text-xl`} />
                  </div>
                  <h3 className="text-base font-bold text-[#0A1F44] mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-3">Ekibimiz</p>
              <h2 className="text-3xl md:text-4xl font-black text-[#0A1F44]">Uzman Kadromuz</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <div key={member.name} className="text-center">
                  <div className="rounded-2xl overflow-hidden mx-auto mb-4" style={{ width: "160px", height: "160px" }}>
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top" />
                  </div>
                  <h3 className="font-bold text-[#0A1F44] mb-1">{member.name}</h3>
                  <p className="text-xs font-semibold text-[#E63329] mb-2">{member.role}</p>
                  <p className="text-xs text-gray-500">{member.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#0A1F44]">
          <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl font-black text-white mb-4">Projeniz İçin Teklif Alın</h2>
            <p className="text-gray-400 mb-8">WhatsApp üzerinden hızlıca iletişime geçin, uzman ekibimiz size yardımcı olsun.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/905001234567?text=Merhaba%2C%20teklif%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#1ebe5d] transition-colors whitespace-nowrap">
                <i className="ri-whatsapp-line text-xl" />WhatsApp ile Teklif Al
              </a>
              <Link to="/urunler" className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors whitespace-nowrap">
                Ürünleri İncele
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
