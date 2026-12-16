import { useState, useMemo, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import WhatsAppFloat from "@/components/feature/WhatsAppFloat";
import ProductCard from "./components/ProductCard";
import { useProducts, useCategories, useUsageAreas } from "@/lib/content";
import { useSeo, breadcrumbLd, truncate } from "@/lib/seo";

export default function ProductsPage() {
  const { kategori, alan } = useParams<{ kategori?: string; alan?: string }>();
  const { data: products } = useProducts();
  const { data: categories } = useCategories();
  const { data: usageAreas } = useUsageAreas();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>(kategori || "all");
  const [activeUsage, setActiveUsage] = useState<string>(alan || "all");

  // Rota değişince (örn. /kullanim/fuar -> /kullanim/magaza) filtre durumunu senkronla
  useEffect(() => {
    setActiveCategory(kategori || "all");
    setActiveUsage(alan || "all");
  }, [kategori, alan]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === "all" || p.categorySlug === activeCategory;
      const matchUsage = activeUsage === "all" || p.usageAreas.includes(activeUsage);
      const normalizeSearch = (value: string) => value.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFKD").replace(/\p{M}/gu, "");
      const needle = normalizeSearch(searchQuery);
      const matchSearch = !needle || [p.name, p.category, p.shortDesc, ...(p.catalog?.codes ?? [])]
        .some((value) => normalizeSearch(value).includes(needle));
      return matchCat && matchUsage && matchSearch;
    });
  }, [products, activeCategory, activeUsage, searchQuery]);

  const currentCategory = categories.find((c) => c.slug === activeCategory);
  const currentUsage = usageAreas.find((u) => u.slug === alan);
  const dataReady = categories.length > 0 && usageAreas.length > 0;
  const unknownSection = dataReady && ((!!kategori && !currentCategory) || (!!alan && !currentUsage));
  const seoPath = kategori ? `/urunler/${kategori}` : alan ? `/kullanim/${alan}` : "/urunler";
  const seoName = currentCategory?.name ?? currentUsage?.name;
  useSeo({
    title: currentCategory
      ? `${currentCategory.name} Fiyatları ve Modelleri`
      : currentUsage
        ? `${currentUsage.name} İçin Display Sistemleri`
        : "Tüm Ürünler: Stand, Lightbox ve Banner Sistemleri",
    description: truncate(
      currentCategory?.description ||
        currentUsage?.description ||
        "Örümcek stand, roll up banner, lightbox, kumaş stand ve fuar sistemlerinde geniş ürün yelpazemizi keşfedin. Türkiye geneli hızlı teslimat."
    ),
    path: seoPath,
    image: currentCategory?.image || currentUsage?.image,
    noindex: unknownSection,
    jsonLd: seoName
      ? breadcrumbLd([{ name: "Anasayfa", path: "/" }, { name: "Ürünler", path: "/urunler" }, { name: seoName, path: seoPath }])
      : undefined,
  });

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-[#0A1F44] py-14">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
              <Link to="/" className="hover:text-white transition-colors">Anasayfa</Link>
              <i className="ri-arrow-right-s-line" />
              <span className="text-white">Ürünler</span>
              {currentCategory && (<><i className="ri-arrow-right-s-line" /><span className="text-[#E63329]">{currentCategory.name}</span></>)}
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
              {currentCategory ? currentCategory.name : "Tüm Ürünler"}
            </h1>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl">
              {currentCategory ? currentCategory.description : "Stand, lightbox, çerçeve ve reklam sistemlerinde geniş ürün yelpazemizi keşfedin."}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="w-full lg:w-64 flex-shrink-0">
              <div className="mb-6">
                <div className="relative">
                  <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input type="text" placeholder="Ürün ara..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#E63329] transition-colors" />
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Ürün Kategorisi</p>
                <div className="space-y-1">
                  <Link to="/urunler" className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${activeCategory === "all" ? "bg-[#E63329] text-white font-semibold" : "text-gray-600 hover:bg-gray-50"}`}>
                    Tüm Kategoriler
                  </Link>
                  {categories.map((cat) => (
                    <Link key={cat.id} to={`/urunler/${cat.slug}`} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer flex items-center justify-between ${activeCategory === cat.slug ? "bg-[#E63329] text-white font-semibold" : "text-gray-600 hover:bg-gray-50"}`}>
                      <span>{cat.name}</span>
                      <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeCategory === cat.slug ? "bg-white/20 text-white" : "bg-gray-100 text-gray-400"}`}>{cat.productCount}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Kullanım Alanı</p>
                <div className="space-y-1">
                  <button onClick={() => setActiveUsage("all")} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${activeUsage === "all" ? "bg-[#0A1F44] text-white font-semibold" : "text-gray-600 hover:bg-gray-50"}`}>
                    Tüm Alanlar
                  </button>
                  {usageAreas.map((area) => (
                    <button key={area.id} onClick={() => setActiveUsage(area.id)} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${activeUsage === area.id ? "bg-[#0A1F44] text-white font-semibold" : "text-gray-600 hover:bg-gray-50"}`}>
                      {area.name}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-gray-500"><strong className="text-[#0A1F44]">{filteredProducts.length}</strong> ürün bulundu</p>
                {(activeCategory !== "all" || activeUsage !== "all" || searchQuery) && (
                  <button onClick={() => { setActiveCategory("all"); setActiveUsage("all"); setSearchQuery(""); }} className="text-xs text-[#E63329] hover:underline cursor-pointer">
                    Filtreleri Temizle
                  </button>
                )}
              </div>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-100 mx-auto mb-4">
                    <i className="ri-search-line text-2xl text-gray-400" />
                  </div>
                  <p className="text-gray-500 font-medium">Ürün bulunamadı</p>
                  <p className="text-sm text-gray-400 mt-1">Farklı filtreler deneyin</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

