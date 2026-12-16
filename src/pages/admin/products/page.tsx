import { useEffect, useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Search, X } from "lucide-react";
import { mapProduct, toProductRow, type Product, type Category, type ProductVariant } from "@/lib/types";
import { upsertRow, deleteRow } from "@/lib/admin";
import { fetchCatalogueRows, fetchCategories, fetchUsageAreas } from "@/lib/content";
import {
  Btn, Modal, Field, Toggle, ListEditor, ImageInput, MultiImageInput, Spinner, inputCls, useToast,
} from "../components/ui";

const slugify = (s: string) =>
  s.toLowerCase()
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const empty = (): Product => ({
  id: "", slug: "", name: "", category: "", categorySlug: "", usageAreas: [], shortDesc: "", description: "",
  image: "", images: [], badge: "", variants: [], features: [], inStock: true, fastDelivery: false,
  todayProduction: false, featured: false, sortOrder: 0, active: true,
});

export default function AdminProducts() {
  const [items, setItems] = useState<Product[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [areas, setAreas] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [editing, setEditing] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  const load = async () => {
    setLoading(true);
    const { products } = await fetchCatalogueRows(true);
    setItems(products.map(mapProduct));
    setLoading(false);
  };
  useEffect(() => {
    load();
    fetchCategories().then(setCats).catch(() => {});
    fetchUsageAreas().then((a) => setAreas(a.map((x) => ({ id: x.id, name: x.name })))).catch(() => {});
  }, []);

  const filtered = useMemo(() => items.filter((p) => {
    const mc = catFilter === "all" || p.categorySlug === catFilter;
    const mq = !q || p.name.toLowerCase().includes(q.toLowerCase());
    return mc && mq;
  }), [items, q, catFilter]);

  const save = async () => {
    if (!editing) return;
    if (!editing.name.trim()) { toast("Ürün adı gerekli", "error"); return; }
    const p = { ...editing };
    if (!p.id) p.id = slugify(p.name) || crypto.randomUUID();
    if (!p.slug) p.slug = slugify(p.name);
    const cat = cats.find((c) => c.slug === p.categorySlug);
    if (cat) p.category = cat.name;
    setSaving(true);
    try {
      await upsertRow("products", toProductRow(p));
      toast("Ürün kaydedildi");
      setEditing(null);
      load();
    } catch (e: any) { toast("Hata: " + e.message, "error"); }
    finally { setSaving(false); }
  };

  const remove = async (p: Product) => {
    if (!window.confirm(`"${p.name}" silinsin mi?`)) return;
    try {
      if (p.catalog) await upsertRow("products", { ...toProductRow(p), active: false });
      else await deleteRow("products", p.id);
      toast(p.catalog ? "Ürün yayından kaldırıldı" : "Silindi"); load();
    }
    catch (e: any) { toast("Hata: " + e.message, "error"); }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ürün ara..." className={`${inputCls} pl-9`} />
        </div>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className={`${inputCls} max-w-[200px]`}>
          <option value="all">Tüm Kategoriler</option>
          {cats.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
        </select>
        <Btn onClick={() => setEditing(empty())}><Plus size={16} /> Yeni Ürün</Btn>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-gray-400 border-b border-gray-100">
              <th className="px-4 py-3 font-semibold">Ürün</th>
              <th className="px-4 py-3 font-semibold hidden md:table-cell">Kategori</th>
              <th className="px-4 py-3 font-semibold">Durum</th>
              <th className="px-4 py-3 font-semibold text-right">İşlem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover bg-gray-100 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="font-medium text-gray-800 truncate">{p.name}</p>
                      <p className="text-xs text-gray-400 truncate">{p.badge}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{p.category}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 flex-wrap">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${p.active ? "bg-emerald-50 text-emerald-600" : "bg-gray-100 text-gray-400"}`}>{p.active ? "Aktif" : "Pasif"}</span>
                    {!p.inStock && <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-50 text-red-500 font-semibold">Stok Yok</span>}
                    {p.featured && <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 font-semibold">Öne Çıkan</span>}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => setEditing(p)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 cursor-pointer"><Pencil size={15} /></button>
                    <button onClick={() => remove(p)} className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 cursor-pointer"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={4} className="text-center text-gray-400 py-12 text-sm">Ürün bulunamadı.</td></tr>}
          </tbody>
        </table>
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.id ? "Ürünü Düzenle" : "Yeni Ürün"} wide>
        {editing && (
          <div>
            <div className="grid md:grid-cols-2 gap-x-5">
              <Field label="Ürün Adı"><input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className={inputCls} /></Field>
              <Field label="Slug (URL)" hint="Boş bırakılırsa addan üretilir"><input value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className={inputCls} placeholder={slugify(editing.name)} /></Field>
              <Field label="Kategori">
                <select value={editing.categorySlug} onChange={(e) => setEditing({ ...editing, categorySlug: e.target.value })} className={inputCls}>
                  <option value="">Seçiniz</option>
                  {cats.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
                </select>
              </Field>
              <Field label="Rozet (Badge)"><input value={editing.badge} onChange={(e) => setEditing({ ...editing, badge: e.target.value })} className={inputCls} placeholder="Çok Satan, Yeni..." /></Field>
            </div>

            <Field label="Kısa Açıklama"><textarea value={editing.shortDesc} onChange={(e) => setEditing({ ...editing, shortDesc: e.target.value })} rows={2} className={inputCls} /></Field>
            <Field label="Detaylı Açıklama"><textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} rows={4} className={inputCls} /></Field>

            <Field label="Kapak Görseli"><ImageInput value={editing.image} onChange={(url) => setEditing({ ...editing, image: url })} /></Field>
            <Field label="Ek Görseller"><MultiImageInput value={editing.images} onChange={(v) => setEditing({ ...editing, images: v })} /></Field>

            <Field label="Kullanım Alanları">
              <div className="flex flex-wrap gap-1.5">
                {areas.map((a) => {
                  const on = editing.usageAreas.includes(a.id);
                  return (
                    <button type="button" key={a.id}
                      onClick={() => setEditing({ ...editing, usageAreas: on ? editing.usageAreas.filter((x) => x !== a.id) : [...editing.usageAreas, a.id] })}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${on ? "bg-[#E63329] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                      {a.name}
                    </button>
                  );
                })}
              </div>
            </Field>

            <Field label="Özellikler"><ListEditor value={editing.features} onChange={(v) => setEditing({ ...editing, features: v })} placeholder="Özellik ekle (Enter)" /></Field>

            {/* Varyant editörü */}
            <Field label="Varyantlar">
              <div className="space-y-3">
                {editing.variants.map((v, i) => (
                  <div key={i} className="border border-gray-100 rounded-xl p-3 bg-gray-50/50">
                    <div className="flex items-center gap-2 mb-2">
                      <input value={v.label} onChange={(e) => {
                        const nv = [...editing.variants]; nv[i] = { ...v, label: e.target.value }; setEditing({ ...editing, variants: nv });
                      }} placeholder="Varyant adı (örn. Boyut)" className={inputCls} />
                      <button type="button" onClick={() => setEditing({ ...editing, variants: editing.variants.filter((_, j) => j !== i) })} className="text-gray-400 hover:text-red-500 cursor-pointer p-2"><X size={16} /></button>
                    </div>
                    <ListEditor value={v.options} onChange={(opts) => {
                      const nv = [...editing.variants]; nv[i] = { ...v, options: opts }; setEditing({ ...editing, variants: nv });
                    }} placeholder="Seçenek ekle (Enter)" />
                  </div>
                ))}
                <Btn variant="ghost" onClick={() => setEditing({ ...editing, variants: [...editing.variants, { label: "", options: [] } as ProductVariant] })}><Plus size={14} /> Varyant Ekle</Btn>
              </div>
            </Field>

            <div className="grid grid-cols-2 gap-3 my-4">
              <Toggle checked={editing.inStock} onChange={(v: boolean) => setEditing({ ...editing, inStock: v })} label="Stokta" />
              <Toggle checked={editing.fastDelivery} onChange={(v: boolean) => setEditing({ ...editing, fastDelivery: v })} label="Hızlı Teslimat" />
              <Toggle checked={editing.todayProduction} onChange={(v: boolean) => setEditing({ ...editing, todayProduction: v })} label="Bugün Üretim" />
              <Toggle checked={editing.featured} onChange={(v: boolean) => setEditing({ ...editing, featured: v })} label="Öne Çıkan" />
              <Toggle checked={editing.active} onChange={(v: boolean) => setEditing({ ...editing, active: v })} label="Yayında (Aktif)" />
            </div>

            <Field label="Sıralama"><input type="number" value={editing.sortOrder} onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })} className={inputCls} /></Field>

            <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
              <Btn variant="ghost" onClick={() => setEditing(null)}>İptal</Btn>
              <Btn onClick={save} loading={saving}>Kaydet</Btn>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

