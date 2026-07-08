import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, BookOpen, Star, Inbox, HelpCircle, Layers, Download } from "lucide-react";
import { counts, recentLeads, seedFromMocks } from "@/lib/admin";
import { Btn, Spinner, useToast } from "../components/ui";

const cards = [
  { key: "products", label: "Ürün", icon: Package, href: "/admin/products", color: "bg-blue-50 text-blue-600" },
  { key: "categories", label: "Kategori", icon: Layers, href: "/admin/categories", color: "bg-violet-50 text-violet-600" },
  { key: "blog_posts", label: "Blog Yazısı", icon: BookOpen, href: "/admin/blog", color: "bg-amber-50 text-amber-600" },
  { key: "faq_items", label: "SSS", icon: HelpCircle, href: "/admin/faq", color: "bg-teal-50 text-teal-600" },
  { key: "refs", label: "Referans", icon: Star, href: "/admin/references", color: "bg-pink-50 text-pink-600" },
  { key: "leads", label: "Teklif Talebi", icon: Inbox, href: "/admin/leads", color: "bg-red-50 text-[#E63329]" },
];

export default function Dashboard() {
  const [data, setData] = useState<Record<string, number> | null>(null);
  const [leads, setLeads] = useState<any[]>([]);
  const [seeding, setSeeding] = useState(false);
  const toast = useToast();

  const load = () => {
    counts().then(setData).catch((e) => toast(e.message, "error"));
    recentLeads().then(setLeads).catch(() => {});
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(load, []);

  const seed = async () => {
    if (!window.confirm("Mevcut demo içeriği (ürünler, blog, referanslar vb.) veritabanına yüklensin mi? Aynı ID'ler güncellenir.")) return;
    setSeeding(true);
    try {
      const res = await seedFromMocks();
      toast(`Yüklendi: ${Object.entries(res).map(([k, v]) => `${k}:${v}`).join(", ")}`);
      load();
    } catch (e: any) { toast("Hata: " + e.message, "error"); }
    finally { setSeeding(false); }
  };

  if (!data) return <Spinner />;

  return (
    <div className="max-w-5xl">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link key={c.key} to={c.href} className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${c.color}`}><Icon size={18} /></div>
              <p className="text-2xl font-black text-gray-900">{data[c.key] ?? 0}</p>
              <p className="text-xs text-gray-400 font-medium">{c.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900 text-sm">Son Teklif Talepleri</h2>
          <Link to="/admin/leads" className="text-xs text-[#E63329] font-semibold hover:underline">Tümü →</Link>
        </div>
        {leads.length === 0 ? (
          <p className="text-sm text-gray-400 py-6 text-center">Henüz talep yok.</p>
        ) : (
          <div className="divide-y divide-gray-50">
            {leads.map((l) => (
              <div key={l.id} className="flex items-center gap-3 py-2.5">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{l.name || "İsimsiz"} · {l.phone}</p>
                  <p className="text-xs text-gray-400 truncate">{l.product || l.message}</p>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${l.status === "yeni" ? "bg-red-50 text-[#E63329]" : l.status === "arandi" ? "bg-amber-50 text-amber-600" : "bg-gray-100 text-gray-500"}`}>{l.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-[#0A1F44] rounded-2xl p-5 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h3 className="text-white font-bold text-sm mb-1">Demo İçeriği Yükle</h3>
          <p className="text-white/50 text-xs max-w-md">Mevcut örnek ürün, kategori, blog ve referansları tek tıkla veritabanına aktarın. İlk kurulumda kullanın.</p>
        </div>
        <Btn onClick={seed} loading={seeding} variant="primary"><Download size={15} /> İçeriği Yükle</Btn>
      </div>
    </div>
  );
}
