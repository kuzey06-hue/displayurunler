import { Link } from "react-router-dom";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

function buildWhatsAppLink(productName: string) {
  const msg = encodeURIComponent(
    `Merhaba, aşağıdaki ürün için fiyat almak istiyorum:\nÜrün: ${productName}\nBilgi alabilir miyim?`
  );
  return `https://wa.me/905315713333?text=${msg}`;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:-translate-y-1 transition-all duration-300">
      <Link to={`/urun/${product.slug}`} aria-label={`${product.name} ürününü incele`} className="relative block overflow-hidden" style={{ height: "220px" }}>
        <img loading="lazy" decoding="async" src={product.image} alt={product.name} className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.inStock && <span className="bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">Stokta Var</span>}
          {product.fastDelivery && <span className="bg-[#E63329] text-white text-xs font-bold px-2 py-0.5 rounded-full">Hızlı Teslim</span>}
          {product.todayProduction && <span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">Bugün Üretimde</span>}
        </div>
        <div className="absolute top-3 right-3">
          <span className="bg-white/90 backdrop-blur-sm text-[#E63329] text-xs font-bold px-2 py-0.5 rounded-full">{product.badge}</span>
        </div>
      </Link>
      <div className="p-5">
        <p className="text-xs font-semibold text-[#E63329] mb-1">{product.category}</p>
        <h3 className="text-base font-bold text-[#0A1F44] mb-2 leading-tight">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-4 leading-relaxed line-clamp-2">{product.shortDesc}</p>
        {product.variants[0] && (
          <div className="mb-4">
            <p className="text-xs text-gray-400 mb-1.5">{product.variants[0].label}:</p>
            <div className="flex flex-wrap gap-1">
              {product.variants[0].options.slice(0, 3).map((opt) => (
                <span key={opt} className="text-xs text-gray-600 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded">{opt}</span>
              ))}
              {product.variants[0].options.length > 3 && (
                <span className="text-xs text-gray-400 px-1">+{product.variants[0].options.length - 3}</span>
              )}
            </div>
          </div>
        )}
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
  );
}

