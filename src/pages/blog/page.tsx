import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import WhatsAppFloat from "@/components/feature/WhatsAppFloat";
import { useBlogPosts } from "@/lib/content";
import { useSeo } from "@/lib/seo";

const blogCategories = ["Tümü", "Stand Sistemleri", "Lightbox Sistemleri", "Kumaş Stand Sistemleri", "Fuar Sistemleri", "Dış Mekan Sistemleri"];

export default function BlogPage() {
  const { data: blogPosts } = useBlogPosts();
  useSeo({
    title: "Blog: Display Sistemleri Rehberi ve Haberler",
    description: "Örümcek stand, roll up banner, lightbox ve fuar standı hakkında rehberler, şehir bazlı çözümler ve sektör haberleri.",
    path: "/blog",
  });
  const [activeCategory, setActiveCategory] = useState("Tümü");
  const filteredPosts = activeCategory === "Tümü" ? blogPosts : blogPosts.filter((p) => p.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-[#0A1F44] py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-4">Blog</p>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Display Dünyasından Haberler</h1>
            <p className="text-gray-400 max-w-xl mx-auto">Stand sistemleri, lightbox, fuar standı ve reklam sistemleri hakkında uzman içerikler.</p>
          </div>
        </div>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex flex-wrap gap-2 mb-10">
              {blogCategories.map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${activeCategory === cat ? "bg-[#E63329] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <Link key={post.id} to={`/blog/${post.slug}`} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:-translate-y-1 transition-all duration-200 cursor-pointer">
                  <div className="overflow-hidden" style={{ height: "220px" }}>
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <span className="inline-block bg-red-50 text-[#E63329] text-xs font-semibold px-3 py-1 rounded-full mb-3">{post.category}</span>
                    <h2 className="text-base font-bold text-[#0A1F44] mb-3 leading-tight group-hover:text-[#E63329] transition-colors">{post.title}</h2>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded">#{tag}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1"><i className="ri-calendar-line" /><span>{post.date}</span></div>
                        <div className="flex items-center gap-1"><i className="ri-time-line" /><span>{post.readTime}</span></div>
                      </div>
                      <span className="text-[#E63329] font-semibold flex items-center gap-1">Oku <i className="ri-arrow-right-line" /></span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
