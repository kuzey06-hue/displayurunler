import { Link } from "react-router-dom";
import { useCategories } from "@/lib/content";

export default function Footer() {
  const { data: categories } = useCategories();
  const currentYear = new Date().getFullYear();

  const productLinks = categories.slice(0, 5).map((cat) => ({
    label: cat.name,
    href: `/urunler/${cat.slug}`,
  }));

  const corporateLinks = [
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "Referanslar", href: "/referanslar" },
    { label: "Blog", href: "/blog" },
    { label: "Sıkça Sorulan Sorular", href: "/sss" },
  ];

  const supportLinks = [
    { label: "Teklif Al", href: "/urunler" },
    { label: "WhatsApp Destek", href: "https://wa.me/905001234567" },
    { label: "Ürün Kataloğu", href: "/urunler" },
    { label: "Yedek Parça", href: "/urunler/aksesuarlar" },
  ];

  const cities = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Konya", "Adana", "Gaziantep"];

  return (
    <footer className="bg-[#0A1F44] text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-5">
              <img
                src="https://static.readdy.ai/image/b5368476057c9c8f26b27413f3f8af69/117e99150be3878f344fc966552db1d4.png"
                alt="Display Ürünler"
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Türkiye'nin önde gelen display sistemleri üreticisi. 15 yılı aşkın deneyimle stand, lightbox, çerçeve ve reklam sistemleri üretiyoruz.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-map-pin-line text-[#E63329]" />
                </div>
                <span>İstanbul, Türkiye</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-phone-line text-[#E63329]" />
                </div>
                <a href="tel:+905001234567" className="hover:text-white transition-colors">
                  +90 500 123 45 67
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-mail-line text-[#E63329]" />
                </div>
                <a href="mailto:info@displayurunler.com" className="hover:text-white transition-colors">
                  info@displayurunler.com
                </a>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">Ürünler</h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/urunler" className="text-sm text-[#E63329] hover:text-red-400 transition-colors font-medium">
                  Tüm Ürünler →
                </Link>
              </li>
            </ul>
          </div>

          {/* Corporate */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">Kurumsal</h3>
            <ul className="space-y-3">
              {corporateLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">Destek</h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Hizmet Verdiğimiz Şehirler
              </p>
              <div className="flex flex-wrap gap-2">
                {cities.map((city) => (
                  <span key={city} className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {currentYear} Display Ürünler. Tüm hakları saklıdır. | Türkiye geneli üretim ve teslimat.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/905001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#25D366] transition-colors cursor-pointer"
              aria-label="WhatsApp"
            >
              <i className="ri-whatsapp-line text-sm text-white" />
            </a>
            <a
              href="#"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#E63329] transition-colors cursor-pointer"
              aria-label="Instagram"
            >
              <i className="ri-instagram-line text-sm text-white" />
            </a>
            <a
              href="#"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#E63329] transition-colors cursor-pointer"
              aria-label="LinkedIn"
            >
              <i className="ri-linkedin-line text-sm text-white" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
