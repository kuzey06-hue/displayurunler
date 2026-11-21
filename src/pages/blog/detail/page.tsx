import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import WhatsAppFloat from "@/components/feature/WhatsAppFloat";
import { useBlogPost } from "@/lib/content";
import { useSeo, breadcrumbLd, truncate, toIsoDate, absoluteUrl, SITE_URL } from "@/lib/seo";

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { post, loading, all } = useBlogPost(slug);
  const relatedPosts = all.filter((p) => p.slug !== slug).slice(0, 3);
  const path = `/blog/${slug ?? ""}`;
  useSeo({
    title: post ? post.title : "Blog",
    description: post ? truncate(post.excerpt || post.content) : "Display Ürünler blog yazıları.",
    path,
    image: post?.image,
    type: "article",
    noindex: !loading && !post,
    jsonLd: post
      ? [
          {
            "@type": "Article",
            headline: post.title,
            description: truncate(post.excerpt || post.content),
            image: [absoluteUrl(post.image)],
            datePublished: toIsoDate(post.date),
            mainEntityOfPage: `${SITE_URL}${path}`,
            author: { "@type": "Organization", name: post.author || "Display Ürünler" },
            publisher: { "@type": "Organization", name: "Display Ürünler", url: SITE_URL },
          },
          breadcrumbLd([{ name: "Anasayfa", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path }]),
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

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center">
            <p className="text-2xl font-bold text-[#0A1F44] mb-4">İçerik bulunamadı</p>
            <Link to="/blog" className="text-[#E63329] hover:underline">Blog&apos;a Dön</Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="relative" style={{ height: "400px" }}>
          <img src={post.image} alt={post.title} className="w-full h-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/80 via-[#0A1F44]/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 max-w-4xl mx-auto px-4 md:px-6 pb-10">
            <span className="inline-block bg-[#E63329] text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">{post.category}</span>
            <h1 className="text-2xl md:text-4xl font-black text-white leading-tight">{post.title}</h1>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 md:px-6 py-12">
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-8 pb-8 border-b border-gray-100">
            <div className="flex items-center gap-2"><i className="ri-user-line" /><span>{post.author}</span></div>
            <div className="flex items-center gap-2"><i className="ri-calendar-line" /><span>{post.date}</span></div>
            <div className="flex items-center gap-2"><i className="ri-time-line" /><span>{post.readTime} okuma</span></div>
          </div>

          <div className="prose max-w-none">
            <p className="text-base text-gray-600 leading-relaxed mb-6">{post.excerpt}</p>
            <h2 className="text-xl font-black text-[#0A1F44] mb-4">{post.title.split(":")[0]} Hakkında Detaylı Bilgi</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Display Ürünler olarak, Türkiye genelinde profesyonel display sistemleri üretimi ve satışı yapıyoruz.
              <strong> Örümcek stand</strong>, <strong>roll up banner</strong>, <strong>lightbox tabela</strong>,
              <strong> kumaş stand</strong> ve <strong>reklam standı</strong> kategorilerinde geniş ürün yelpazemizle işletmenizin ihtiyaçlarını karşılıyoruz.
            </p>
            <h3 className="text-lg font-bold text-[#0A1F44] mb-3">Neden Display Ürünler&apos;i Tercih Etmelisiniz?</h3>
            <ul className="space-y-2 mb-6">
              {["Üretici firma olarak aracısız en rekabetçi fiyatlar", "2-5 gün hızlı üretim süresi", "Türkiye geneli 81 ile teslimat", "1 yıl üretici garantisi ve yedek parça desteği", "7/24 WhatsApp destek hattı"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                  <i className="ri-check-line text-[#E63329] mt-0.5 flex-shrink-0" />{item}
                </li>
              ))}
            </ul>
            <h3 className="text-lg font-bold text-[#0A1F44] mb-3">Türkiye Geneli Üretim ve Teslimat</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              İstanbul, Ankara, İzmir, Bursa, Antalya, Konya ve Türkiye&apos;nin tüm şehirlerine hızlı kargo ile teslimat yapıyoruz.
            </p>
            <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-gray-100">
              {post.tags.map((tag) => (
                <span key={tag} className="text-xs text-gray-500 bg-gray-50 border border-gray-100 px-3 py-1 rounded-full">#{tag}</span>
              ))}
            </div>
          </div>

          <div className="mt-12 bg-[#0A1F44] rounded-2xl p-8 text-center">
            <h3 className="text-xl font-black text-white mb-3">Hemen Teklif Alın</h3>
            <p className="text-gray-400 text-sm mb-6">WhatsApp üzerinden saniyeler içinde teklif alın.</p>
            <a href="https://wa.me/905001234567?text=Merhaba%2C%20teklif%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#1ebe5d] transition-colors whitespace-nowrap">
              <i className="ri-whatsapp-line text-lg" />WhatsApp ile Teklif Al
            </a>
          </div>

          <div className="mt-14">
            <h2 className="text-2xl font-black text-[#0A1F44] mb-8">İlgili İçerikler</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedPosts.map((rp) => (
                <Link key={rp.id} to={`/blog/${rp.slug}`} className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:-translate-y-1 transition-all duration-200">
                  <div className="overflow-hidden" style={{ height: "140px" }}>
                    <img src={rp.image} alt={rp.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#E63329] font-semibold mb-1">{rp.category}</p>
                    <p className="text-sm font-bold text-[#0A1F44] group-hover:text-[#E63329] transition-colors leading-tight">{rp.title}</p>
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
