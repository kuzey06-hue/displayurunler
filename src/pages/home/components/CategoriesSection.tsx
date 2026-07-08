import { Link } from "react-router-dom";
import { useCategories, useUsageAreas } from "@/lib/content";

export default function CategoriesSection() {
  const { data: categories } = useCategories();
  const { data: usageAreas } = useUsageAreas();
  return (
    <section className="py-20 bg-[#FFF8F8]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-3">Akıllı Navigasyon</p>
          <h2 className="text-3xl md:text-4xl font-black text-[#0A1F44] mb-4">İhtiyacınıza Göre Keşfedin</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm md:text-base">
            Ürün tipine veya kullanım alanına göre arama yaparak en uygun display sistemini bulun.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#E63329]">
                <i className="ri-grid-line text-white text-sm" />
              </div>
              <h3 className="text-lg font-bold text-[#0A1F44]">Ürün Kategorileri</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/urunler/${cat.slug}`}
                  className="group bg-white rounded-xl p-4 border border-gray-100 hover:border-[#E63329]/30 hover:-translate-y-1 transition-all duration-200 cursor-pointer"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-red-50 group-hover:bg-[#E63329] transition-colors mb-3">
                    <i className={`${cat.icon} text-[#E63329] group-hover:text-white text-lg transition-colors`} />
                  </div>
                  <p className="text-sm font-semibold text-[#0A1F44] group-hover:text-[#E63329] transition-colors leading-tight mb-1">
                    {cat.name}
                  </p>
                  <p className="text-xs text-gray-400">{cat.productCount} ürün</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#0A1F44]">
                <i className="ri-map-pin-line text-white text-sm" />
              </div>
              <h3 className="text-lg font-bold text-[#0A1F44]">Kullanım Alanları</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {usageAreas.map((area) => (
                <Link
                  key={area.id}
                  to={`/kullanim/${area.slug}`}
                  className="group relative overflow-hidden rounded-xl cursor-pointer"
                  style={{ height: "140px" }}
                >
                  <img
                    src={area.image}
                    alt={area.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/80 via-[#0A1F44]/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-sm font-bold text-white">{area.name}</p>
                    <p className="text-xs text-gray-300 hidden sm:block">{area.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
