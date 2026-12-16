import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import WhatsAppFloat from "@/components/feature/WhatsAppFloat";
import { useProduct } from "@/lib/content";
import { useSeo, breadcrumbLd, truncate, absoluteUrl, SITE_URL } from "@/lib/seo";

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { product, loading, all: products } = useProduct(slug);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [activeImage, setActiveImage] = useState(0);
  useEffect(() => { setSelectedVariants({}); setActiveImage(0); }, [slug]);
  const path = `/urun/${slug ?? ""}`;
  useSeo({
    title: product ? `${product.name} Fiyatları ve Üretimi` : "Ürün",
    description: product ? truncate(product.shortDesc || product.description) : "Display Ürünler ürün sayfası.",
    path,
    image: product?.image,
    type: "product",
    noindex: !loading && !product,
    jsonLd: product
      ? [
          {
            "@type": "Product",
            name: product.name,
            description: truncate(product.shortDesc || product.description, 300),
            image: (product.images.length > 0 ? product.images : [product.image]).filter(Boolean).map(absoluteUrl),
            category: product.category,
            brand: { "@type": "Brand", name: product.catalog?.brand || "Display Ürünler" },
            ...(product.catalog?.codes.length === 1 ? { mpn: product.catalog.codes[0] } : {}),
            url: `${SITE_URL}${path}`,
          },
          breadcrumbLd([
            { name: "Anasayfa", path: "/" },
            { name: "Ürünler", path: "/urunler" },
            ...(product.categorySlug ? [{ name: product.category, path: `/urunler/${product.categorySlug}` }] : []),
            { name: product.name, path },
          ]),
        ]
      : undefined,
  });

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="w-8 h-8 border-2 border-[#E63329] border-t-transparent rounded-full animate-spin" />
        </div>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center">
            <p className="text-2xl font-bold text-[#0A1F44] mb-4">Ürün bulunamadı</p>
            <Link to="/urunler" className="text-[#E63329] hover:underline">Ürünlere Dön</Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const handleVariantSelect = (label: string, option: string) => {
    setSelectedVariants((prev) => ({ ...prev, [label]: option }));
  };

  const buildWhatsAppMessage = () => {
    const variantLines = product.variants.map((v) => `${v.label}: ${selectedVariants[v.label] || "Belirtilmedi"}`).join("\n");
    const msg = `Merhaba, aşağıdaki ürün için fiyat almak istiyorum:\nÜrün: ${product.name}\n${variantLines}\nBağlantı: ${SITE_URL}${path}\nBilgi alabilir miyim?`;
    return `https://wa.me/905315713333?text=${encodeURIComponent(msg)}`;
  };

  const allImages = product.images.length > 0 ? product.images : [product.image];

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-[#FFF8F8] border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
              <Link to="/" className="hover:text-[#E63329] transition-colors">Anasayfa</Link>
              <i className="ri-arrow-right-s-line" />
              <Link to="/urunler" className="hover:text-[#E63329] transition-colors">Ürünler</Link>
              <i className="ri-arrow-right-s-line" />
              <Link to={`/urunler/${product.categorySlug}`} className="hover:text-[#E63329] transition-colors">{product.category}</Link>
              <i className="ri-arrow-right-s-line" />
              <span className="text-[#0A1F44] font-medium">{product.name}</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="rounded-2xl overflow-hidden mb-4 bg-gray-50" style={{ height: "450px" }}>
                <img src={allImages[activeImage]} alt={product.name} className="w-full h-full object-contain p-4" />
              </div>
              {allImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {allImages.map((img, idx) => (
                    <button key={idx} aria-label={`${product.name} görsel ${idx + 1}`} aria-pressed={activeImage === idx} onClick={() => setActiveImage(idx)} className={`rounded-xl overflow-hidden border-2 transition-colors cursor-pointer flex-shrink-0 ${activeImage === idx ? "border-[#E63329]" : "border-gray-100"}`} style={{ width: "80px", height: "80px" }}>
                      <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-contain p-4" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                {product.inStock && <span className="bg-green-50 text-green-600 text-xs font-bold px-3 py-1 rounded-full border border-green-100"><i className="ri-checkbox-circle-line mr-1" />Stokta Var</span>}
                {product.fastDelivery && <span className="bg-red-50 text-[#E63329] text-xs font-bold px-3 py-1 rounded-full border border-red-100"><i className="ri-truck-line mr-1" />Hızlı Teslim</span>}
                {product.todayProduction && <span className="bg-orange-50 text-orange-600 text-xs font-bold px-3 py-1 rounded-full border border-orange-100"><i className="ri-fire-line mr-1" />Bugün Üretimde</span>}
              </div>

              <p className="text-sm font-semibold text-[#E63329] mb-2">{product.category}</p>
              <h1 className="text-2xl md:text-3xl font-black text-[#0A1F44] mb-4">{product.name}</h1>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">{product.description}</p>

              <div className="grid grid-cols-2 gap-2 mb-8">
                {product.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-4 h-4 flex items-center justify-center"><i className="ri-check-line text-[#E63329]" /></div>
                    {f}
                  </div>
                ))}
              </div>

              <div className="space-y-5 mb-8">
                {product.variants.map((variant) => (
                  <div key={variant.label}>
                    <p className="text-sm font-semibold text-[#0A1F44] mb-2">
                      {variant.label}
                      {selectedVariants[variant.label] && <span className="text-[#E63329] ml-2 font-normal">: {selectedVariants[variant.label]}</span>}
                    </p>
                    {variant.options.length > 12 ? (
                      <select aria-label={variant.label} value={selectedVariants[variant.label] || ""} onChange={(e) => handleVariantSelect(variant.label, e.target.value)} className="w-full max-w-sm border border-gray-200 rounded-lg p-2 text-sm">
                        <option value="">Seçiniz</option>
                        {variant.options.map((option) => <option key={option} value={option}>{option}</option>)}
                      </select>
                    ) : <div className="flex flex-wrap gap-2">
                      {variant.options.map((option) => (
                        <button key={option} onClick={() => handleVariantSelect(variant.label, option)} className={`px-3 py-1.5 rounded-lg text-sm border transition-all cursor-pointer whitespace-nowrap ${selectedVariants[variant.label] === option ? "border-[#E63329] bg-[#E63329] text-white font-semibold" : "border-gray-200 text-gray-600 hover:border-[#E63329] hover:text-[#E63329]"}`}>
                          {option}
                        </button>
                      ))}
                    </div>}
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <a href={buildWhatsAppMessage()} target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-xl text-base font-bold hover:bg-[#1ebe5d] transition-colors whitespace-nowrap">
                  <i className="ri-whatsapp-line text-xl" />WhatsApp ile Teklif Al
                </a>
                <a href={buildWhatsAppMessage()} target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-2 border-2 border-[#E63329] text-[#E63329] py-3.5 rounded-xl text-base font-bold hover:bg-red-50 transition-colors whitespace-nowrap">
                  <i className="ri-phone-line" />Hızlı Teklif Al
                </a>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-2 gap-3">
                {[
                  { icon: "ri-time-line", text: "2-5 Gün Üretim" },
                  { icon: "ri-truck-line", text: "Türkiye Geneli Teslimat" },
                  { icon: "ri-shield-check-line", text: "Yedek Parça Garantisi" },
                  { icon: "ri-building-2-line", text: "Üretici Firma" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-2 text-xs text-gray-500">
                    <div className="w-4 h-4 flex items-center justify-center"><i className={`${item.icon} text-[#E63329]`} /></div>
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {product.catalog && (
            <section aria-labelledby="technical-title" className="mt-12 rounded-2xl border border-gray-100 bg-gray-50 p-5 md:p-8">
              <h2 id="technical-title" className="text-xl font-bold text-[#0A1F44] mb-5">Teknik Bilgiler</h2>
              <dl className="grid sm:grid-cols-2 gap-5 text-sm mb-6">
                <div><dt className="text-gray-500">Marka</dt><dd className="font-semibold mt-1">{product.catalog.brand}</dd></div>
                <div><dt className="text-gray-500">Katalog Sayfası</dt><dd className="font-semibold mt-1">{product.catalog.printed_pages.join(", ")}</dd></div>
                {product.catalog.material && <div className="sm:col-span-2"><dt className="text-gray-500">Malzeme ve Profil</dt><dd className="font-semibold mt-1">{product.catalog.material}</dd></div>}
              </dl>
              {product.catalog.codes.length > 0 && (
                <details className="mb-5 rounded-xl bg-white border border-gray-100 p-4">
                  <summary className="cursor-pointer font-semibold text-sm text-[#0A1F44]">Üretici Ürün Kodları ({product.catalog.codes.length})</summary>
                  <ul className="mt-3 flex flex-wrap gap-2 text-xs font-mono break-all">{product.catalog.codes.map((code) => <li key={code} className="bg-gray-50 px-2 py-1 rounded">{code}</li>)}</ul>
                </details>
              )}
              <div className="flex flex-wrap gap-3">{product.catalog.technical_images.map((image, i) => (
                <a key={image} href={image} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#E63329] border border-red-100 bg-white rounded-lg px-4 py-2">
                  <i className="ri-ruler-line" /> Teknik Çizim ve Ölçü Tablosu{product.catalog!.technical_images.length > 1 ? ` ${i + 1}` : ""}
                </a>
              ))}</div>
            </section>
          )}

          <div className="mt-16">
            <h2 className="text-2xl font-black text-[#0A1F44] mb-8">Benzer Ürünler</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4).map((p) => (
                <Link key={p.id} to={`/urun/${p.slug}`} className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:-translate-y-1 transition-all duration-200">
                  <div className="overflow-hidden" style={{ height: "160px" }}>
                    <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#E63329] font-semibold mb-1">{p.category}</p>
                    <p className="text-sm font-bold text-[#0A1F44] group-hover:text-[#E63329] transition-colors">{p.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

