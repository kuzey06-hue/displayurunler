import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCategories, useUsageAreas } from "@/lib/content";

export default function Navbar() {
  const { data: categories } = useCategories();
  const { data: usageAreas } = useUsageAreas();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [location]);

  const navLinks = [
    { label: "Anasayfa", href: "/" },
    { label: "Ürünler", href: "/urunler", hasDropdown: true },
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "Referanslar", href: "/referanslar" },
    { label: "SSS", href: "/sss" },
    { label: "Blog", href: "/blog" },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <img
              src="https://static.readdy.ai/image/b5368476057c9c8f26b27413f3f8af69/117e99150be3878f344fc966552db1d4.png"
              alt="Display Ürünler Logo"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <button
                    className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      scrolled
                        ? isActive(link.href)
                          ? "text-[#E63329]"
                          : "text-gray-700 hover:text-[#E63329]"
                        : isActive(link.href)
                        ? "text-[#E63329]"
                        : "text-gray-800 hover:text-[#E63329]"
                    }`}
                  >
                    {link.label}
                    <i className="ri-arrow-down-s-line text-base" />
                  </button>

                  {productsOpen && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[700px] max-h-[calc(100vh-110px)] overflow-y-auto bg-white rounded-2xl shadow-xl border border-gray-100 p-6 grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                          Ürün Tipine Göre
                        </p>
                        <div className="space-y-1">
                          {categories.map((cat) => (
                            <Link
                              key={cat.id}
                              to={`/urunler/${cat.slug}`}
                              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-50 group transition-colors"
                            >
                              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-50 group-hover:bg-red-100 transition-colors">
                                <i className={`${cat.icon} text-[#E63329] text-sm`} />
                              </div>
                              <span className="text-sm text-gray-700 group-hover:text-[#E63329] font-medium transition-colors">
                                {cat.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                          Kullanım Alanına Göre
                        </p>
                        <div className="space-y-1">
                          {usageAreas.map((area) => (
                            <Link
                              key={area.id}
                              to={`/kullanim/${area.slug}`}
                              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-50 group transition-colors"
                            >
                              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-50 group-hover:bg-red-100 transition-colors">
                                <i className="ri-map-pin-line text-gray-500 group-hover:text-[#E63329] text-sm transition-colors" />
                              </div>
                              <div>
                                <p className="text-sm text-gray-700 group-hover:text-[#E63329] font-medium transition-colors">
                                  {area.name}
                                </p>
                                <p className="text-xs text-gray-400">{area.description}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    scrolled
                      ? isActive(link.href)
                        ? "text-[#E63329]"
                        : "text-gray-700 hover:text-[#E63329]"
                      : isActive(link.href)
                      ? "text-[#E63329]"
                      : "text-gray-800 hover:text-[#E63329]"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/905315713333?text=Merhaba%2C%20Display%20%C3%9Cr%C3%BCnler%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#1ebe5d] transition-colors whitespace-nowrap cursor-pointer"
            >
              <i className="ri-whatsapp-line text-base" />
              WhatsApp
            </a>
            <Link
              to="/urunler"
              className="bg-[#E63329] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors whitespace-nowrap"
            >
              Teklif Al
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menüyü aç"
          >
            <i className={`${mobileOpen ? "ri-close-line" : "ri-menu-line"} text-xl`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-red-50 text-[#E63329]"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <a
                href="https://wa.me/905315713333?text=Merhaba%2C%20Display%20%C3%9Cr%C3%BCnler%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-lg text-sm font-semibold whitespace-nowrap"
              >
                <i className="ri-whatsapp-line" />
                WhatsApp ile İletişim
              </a>
              <Link
                to="/urunler"
                className="flex items-center justify-center bg-[#E63329] text-white px-4 py-3 rounded-lg text-sm font-semibold whitespace-nowrap"
              >
                Teklif Al
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

