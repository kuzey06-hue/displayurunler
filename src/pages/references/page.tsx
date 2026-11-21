import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import WhatsAppFloat from "@/components/feature/WhatsAppFloat";
import { useReferences, useStats } from "@/lib/content";
import { useSeo } from "@/lib/seo";

export default function ReferencesPage() {
  const { data: references } = useReferences();
  const stats = useStats();
  useSeo({
    title: "Referanslarımız",
    description: "Fuar, mağaza ve kurumsal projelerde Türkiye'nin dört bir yanındaki müşterilerimizin Display Ürünler hakkındaki yorumları ve referans projelerimiz.",
    path: "/referanslar",
  });
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-[#0A1F44] py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-4">Referanslarımız</p>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
              Türkiye&apos;nin Önde Gelen Markaları
              <span className="block text-[#E63329]">Bize Güveniyor</span>
            </h1>
            <p className="text-gray-400 max-w-xl mx-auto">2000&apos;den fazla mutlu müşterimizin deneyimlerini okuyun.</p>
          </div>
        </div>

        <section className="py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-4xl font-black text-[#E63329] mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#FFF8F8]">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#0A1F44] mb-4">Müşteri Yorumları</h2>
              <p className="text-gray-500 text-sm">İstanbul, Ankara, İzmir ve Türkiye&apos;nin dört bir yanından referanslarımız.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {references.map((ref) => (
                <div key={ref.id} className="bg-white rounded-2xl p-6 border border-gray-100 hover:-translate-y-1 transition-all duration-200">
                  <div className="flex items-start gap-4 mb-4">
                    <img src={ref.image} alt={ref.person} className="w-14 h-14 rounded-full object-cover object-top flex-shrink-0" />
                    <div>
                      <p className="font-bold text-[#0A1F44]">{ref.person}</p>
                      <p className="text-xs text-gray-500">{ref.company}</p>
                      <p className="text-xs text-[#E63329] font-semibold">{ref.city} · {ref.sector}</p>
                      <div className="flex gap-0.5 mt-1">
                        {Array.from({ length: ref.rating }).map((_, i) => <i key={i} className="ri-star-fill text-yellow-400 text-xs" />)}
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <i className="ri-double-quotes-l text-5xl text-red-50 absolute -top-3 -left-1" />
                    <p className="text-sm text-gray-600 leading-relaxed pl-6">{ref.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#0A1F44]">
          <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl font-black text-white mb-4">Siz de Referanslarımız Arasına Katılın</h2>
            <p className="text-gray-400 mb-8">Projeniz için hemen teklif alın, profesyonel ekibimiz size yardımcı olsun.</p>
            <a href="https://wa.me/905315713333?text=Merhaba%2C%20teklif%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#1ebe5d] transition-colors whitespace-nowrap">
              <i className="ri-whatsapp-line text-xl" />WhatsApp ile Teklif Al
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
