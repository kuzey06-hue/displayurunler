import { Link } from "react-router-dom";
import { useBlogPosts } from "@/lib/content";

export default function BlogSection() {
  const { data: blogPosts } = useBlogPosts();
  const displayPosts = blogPosts.slice(0, 3);

  return (
    <section className="py-20 bg-[#FFF8F8]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-3">SEO İçerikler</p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0A1F44]">Display Dünyasından Haberler</h2>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 text-[#E63329] font-semibold text-sm hover:gap-3 transition-all whitespace-nowrap">
            Tüm İçerikleri Gör <i className="ri-arrow-right-line" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayPosts.map((post) => (
            <Link key={post.id} to={`/blog/${post.slug}`} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:-translate-y-1 transition-all duration-200 cursor-pointer">
              <div className="overflow-hidden" style={{ height: "200px" }}>
                <img src={post.image} alt={post.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <span className="inline-block bg-red-50 text-[#E63329] text-xs font-semibold px-3 py-1 rounded-full mb-3">{post.category}</span>
                <h3 className="text-sm md:text-base font-bold text-[#0A1F44] mb-3 leading-tight group-hover:text-[#E63329] transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <div className="flex items-center gap-1"><i className="ri-calendar-line" /><span>{post.date}</span></div>
                  <div className="flex items-center gap-1"><i className="ri-time-line" /><span>{post.readTime} okuma</span></div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
