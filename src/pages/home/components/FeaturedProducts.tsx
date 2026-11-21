import { Link } from "react-router-dom";
import { useProducts } from "@/lib/content";

function buildWhatsAppLink(productName: string) {
  const msg = encodeURIComponent(
    `Merhaba, aşağıdaki ürün için fiyat almak istiyorum:\nÜrün: ${productName}\nBilgi alabilir miyim?`
  );
  return `https://wa.me/905315713333?text=${msg}`;
}

export default function FeaturedProducts() {
  const { data: products } = useProducts();
  const featured = products.filter((p) => p.featured);
  const featuredProducts = (featured.length > 0 ? featured : products).slice(0, 6);
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-3">Popüler Çözümler</p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0A1F44]">En Çok Tercih Edilen Ürünler</h2>
          </div>
          <Link to="/urunler" className="inline-flex items-center gap-2 text-[#E63329] font-semibold text-sm hover:gap-3 transition-all whitespace-nowrap">
            Tüm Ürünleri Gör <i className="ri-arrow-right-line" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <div key={product.id} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:-translate-y-1 transition-all duration-300">
              <div className="relative overflow-hidden" style={{ height: "220px" }}>
                <img src={product.image} alt={product.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.inStock && <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">Stokta Var</span>}
                  {product.fastDelivery && <span className="bg-[#E63329] text-white text-xs font-bold px-2 py-1 rounded-full">Hızlı Teslim</span>}
                  {product.todayProduction && <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">Bugün Üretimde</span>}
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-white/90 backdrop-blur-sm text-[#E63329] text-xs font-bold px-2 py-1 rounded-full">{product.badge}</span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold text-[#E63329] mb-2">{product.category}</p>
                <h3 className="text-base font-bold text-[#0A1F44] mb-2 leading-tight">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-4 leading-relaxed line-clamp-2">{product.shortDesc}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {product.features.slice(0, 2).map((f) => (
                    <span key={f} className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">{f}</span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Link to={`/urun/${product.slug}`} className="flex-1 text-center border border-[#E63329] text-[#E63329] text-sm font-semibold py-2.5 rounded-lg hover:bg-red-50 transition-colors whitespace-nowrap">
                    İncele
                  </Link>
                  <a href={buildWhatsAppLink(product.name)} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-[#E63329] text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap">
                    Teklif Al
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
