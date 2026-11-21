import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import {
  LayoutDashboard, Package, Layers, MapPin, BookOpen, HelpCircle, Star,
  Inbox, Home, Settings, LogOut, Globe, ChevronRight,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { ToastProvider } from "./components/ui";
import { useSeo } from "@/lib/seo";

interface NavItem { label: string; href: string; icon: React.ElementType }

const navGroups: { title?: string; items: NavItem[] }[] = [
  { items: [{ label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard }] },
  {
    title: "Katalog",
    items: [
      { label: "Ürünler", href: "/admin/products", icon: Package },
      { label: "Kategoriler", href: "/admin/categories", icon: Layers },
      { label: "Kullanım Alanları", href: "/admin/usage-areas", icon: MapPin },
    ],
  },
  {
    title: "İçerik",
    items: [
      { label: "Blog", href: "/admin/blog", icon: BookOpen },
      { label: "SSS", href: "/admin/faq", icon: HelpCircle },
      { label: "Referanslar", href: "/admin/references", icon: Star },
      { label: "Anasayfa Editörü", href: "/admin/homepage", icon: Home },
    ],
  },
  { title: "Talepler", items: [{ label: "Teklif Talepleri", href: "/admin/leads", icon: Inbox }] },
  { title: "Sistem", items: [{ label: "Site Ayarları", href: "/admin/settings", icon: Settings }] },
];

const titles: Record<string, string> = {
  "/admin/dashboard": "Dashboard",
  "/admin/products": "Ürün Yönetimi",
  "/admin/categories": "Kategoriler",
  "/admin/usage-areas": "Kullanım Alanları",
  "/admin/blog": "Blog Yazıları",
  "/admin/faq": "Sıkça Sorulan Sorular",
  "/admin/references": "Referanslar",
  "/admin/homepage": "Anasayfa Editörü",
  "/admin/leads": "Teklif Talepleri",
  "/admin/settings": "Site Ayarları",
};

export default function AdminLayout() {
  const { pathname } = useLocation();
  useSeo({ title: "Yönetim Paneli", description: "Yönetim paneli.", path: "/admin", noindex: true });
  const navigate = useNavigate();
  const { signOut, session } = useAuth();

  const logout = async () => { await signOut(); navigate("/admin"); };

  return (
    <ToastProvider>
      <div className="flex h-screen bg-gray-50 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 flex-shrink-0 bg-[#0A1F44] flex flex-col">
          <div className="px-6 py-5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#E63329] flex items-center justify-center">
                <span className="text-white font-black text-xs">D</span>
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-none">DISPLAY</p>
                <p className="text-white/40 text-[10px] uppercase tracking-widest mt-0.5">Admin Panel</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-3 py-3 overflow-y-auto space-y-4">
            {navGroups.map((g, gi) => (
              <div key={gi}>
                {g.title && <p className="px-3 mb-1.5 text-[10px] font-bold text-white/25 uppercase tracking-widest">{g.title}</p>}
                <div className="space-y-0.5">
                  {g.items.map((item) => {
                    const active = pathname === item.href;
                    const Icon = item.icon;
                    return (
                      <Link key={item.href} to={item.href}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                          active ? "bg-[#E63329] text-white shadow-lg shadow-red-500/20" : "text-white/50 hover:text-white hover:bg-white/10"
                        }`}>
                        <Icon size={17} className={active ? "text-white" : "text-white/40 group-hover:text-white/80"} />
                        <span>{item.label}</span>
                        {active && <ChevronRight size={14} className="ml-auto opacity-70" />}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className="px-3 py-4 border-t border-white/10 space-y-1">
            <Link to="/" target="_blank" className="flex items-center gap-3 px-3 py-2 rounded-xl text-white/40 hover:text-white/70 hover:bg-white/5 transition-all text-xs">
              <Globe size={15} /> Siteyi Görüntüle
            </Link>
            <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-500/10 transition-colors cursor-pointer group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-bold">A</span>
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-white text-xs font-semibold truncate">Admin</p>
                <p className="text-white/40 text-[10px] truncate">{session?.user?.email ?? ""}</p>
              </div>
              <LogOut size={14} className="text-white/30 group-hover:text-red-400 flex-shrink-0 transition-colors" />
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <header className="h-14 bg-white border-b border-gray-100 flex items-center px-6 gap-4 flex-shrink-0">
            <h1 className="text-sm font-bold text-gray-900 flex-1">{titles[pathname] ?? "Admin Panel"}</h1>
            <div className="text-xs text-gray-400">
              {new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
