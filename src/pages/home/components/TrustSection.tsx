import { useReferences } from "@/lib/content";

export default function TrustSection() {
  const { data: references } = useReferences();
  const displayRefs = references.slice(0, 4);

  return (
    <section className="py-20 bg-[#FFF8F8]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-3">Müşteri Yorumları</p>
          <h2 className="text-3xl md:text-4xl font-black text-[#0A1F44] mb-4">
            Türkiye&apos;nin Dört Bir Yanından Referanslarımız
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm md:text-base">
            2000&apos;den fazla mutlu müşterimizin deneyimlerini okuyun.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
          {[
            { value: "2000+", label: "Mutlu Müşteri", icon: "ri-user-smile-line" },
            { value: "15+", label: "Yıllık Deneyim", icon: "ri-award-line" },
            { value: "50+", label: "Ürün Çeşidi", icon: "ri-store-line" },
            { value: "81 İl", label: "Teslimat Ağı", icon: "ri-map-pin-line" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-6 text-center border border-gray-100">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-50 mx-auto mb-4">
                <i className={`${stat.icon} text-[#E63329] text-xl`} />
              </div>
              <p className="text-3xl font-black text-[#0A1F44] mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayRefs.map((ref) => (
            <div key={ref.id} className="bg-white rounded-2xl p-6 border border-gray-100 hover:-translate-y-1 transition-all duration-200">
              <div className="flex items-start gap-4 mb-4">
                <img src={ref.image} alt={ref.person} className="w-12 h-12 rounded-full object-cover object-top flex-shrink-0" />
                <div>
                  <p className="font-bold text-[#0A1F44] text-sm">{ref.person}</p>
                  <p className="text-xs text-gray-500">{ref.company} · {ref.city}</p>
                  <div className="flex gap-0.5 mt-1">
                    {Array.from({ length: ref.rating }).map((_, i) => (
                      <i key={i} className="ri-star-fill text-yellow-400 text-xs" />
                    ))}
                  </div>
                </div>
              </div>
              <div className="relative">
                <i className="ri-double-quotes-l text-4xl text-red-100 absolute -top-2 -left-1" />
                <p className="text-sm text-gray-600 leading-relaxed pl-6">{ref.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
