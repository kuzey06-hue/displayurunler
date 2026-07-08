import { useEffect, useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { upsertRow, deleteRow } from "@/lib/admin";
import { Btn, Modal, Field, Toggle, ListEditor, ImageInput, Spinner, inputCls, useToast } from "./ui";

const slugify = (s: string) =>
  s.toLowerCase()
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export type FieldType = "text" | "textarea" | "number" | "image" | "list" | "toggle";

export interface FieldDef {
  name: string;
  label: string;
  type?: FieldType;
  hint?: string;
  full?: boolean;
}

export interface ColumnDef {
  name: string;
  label: string;
  image?: boolean;
  badge?: boolean;
}

interface CrudPageProps {
  table: string;
  title: string;
  singular: string;
  columns: ColumnDef[];
  fields: FieldDef[];
  searchField?: string;
  defaults?: Record<string, any>;
  autoSlug?: boolean; // name -> slug + id
}

export default function CrudPage({ table, title, singular, columns, fields, searchField = "name", defaults = {}, autoSlug }: CrudPageProps) {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<any | null>(null);
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from(table).select("*").order("sort_order", { ascending: true });
    if (error) toast(error.message, "error");
    setRows(data ?? []);
    setLoading(false);
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, [table]);

  const filtered = useMemo(
    () => rows.filter((r) => !q || String(r[searchField] ?? "").toLowerCase().includes(q.toLowerCase())),
    [rows, q, searchField]
  );

  const openNew = () => {
    const blank: Record<string, any> = { sort_order: rows.length, ...defaults };
    fields.forEach((f) => { if (!(f.name in blank)) blank[f.name] = f.type === "list" ? [] : f.type === "toggle" ? false : f.type === "number" ? 0 : ""; });
    setEditing(blank);
  };

  const save = async () => {
    if (!editing) return;
    const row = { ...editing };
    if (autoSlug) {
      const base = slugify(row.name || row.title || "");
      if (!row.slug) row.slug = base;
      if (!row.id) row.id = base || crypto.randomUUID();
    }
    if (!row.id) row.id = crypto.randomUUID();
    setSaving(true);
    try { await upsertRow(table, row); toast("Kaydedildi"); setEditing(null); load(); }
    catch (e: any) { toast("Hata: " + e.message, "error"); }
    finally { setSaving(false); }
  };

  const remove = async (r: any) => {
    if (!window.confirm("Bu kayıt silinsin mi?")) return;
    try { await deleteRow(table, r.id); toast("Silindi"); load(); }
    catch (e: any) { toast("Hata: " + e.message, "error"); }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ara..." className={`${inputCls} pl-9`} />
        </div>
        <Btn onClick={openNew}><Plus size={16} /> Yeni {singular}</Btn>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-gray-400 border-b border-gray-100">
              {columns.map((c) => <th key={c.name} className="px-4 py-3 font-semibold">{c.label}</th>)}
              <th className="px-4 py-3 font-semibold text-right">İşlem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50/50">
                {columns.map((c) => (
                  <td key={c.name} className="px-4 py-3 text-gray-600">
                    {c.image ? <img src={r[c.name]} alt="" className="w-9 h-9 rounded-lg object-cover bg-gray-100" />
                      : c.badge ? <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-medium">{r[c.name]}</span>
                      : <span className="line-clamp-1">{String(r[c.name] ?? "")}</span>}
                  </td>
                ))}
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => setEditing({ ...r })} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 cursor-pointer"><Pencil size={15} /></button>
                    <button onClick={() => remove(r)} className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 cursor-pointer"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={columns.length + 1} className="text-center text-gray-400 py-12 text-sm">Kayıt yok.</td></tr>}
          </tbody>
        </table>
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.id ? `${singular} Düzenle` : `Yeni ${singular}`} wide>
        {editing && (
          <div>
            <div className="grid md:grid-cols-2 gap-x-5">
              {fields.map((f) => {
                const val = editing[f.name];
                const set = (v: any) => setEditing({ ...editing, [f.name]: v });
                const control =
                  f.type === "textarea" ? <textarea value={val ?? ""} onChange={(e) => set(e.target.value)} rows={4} className={inputCls} />
                  : f.type === "number" ? <input type="number" value={val ?? 0} onChange={(e) => set(Number(e.target.value))} className={inputCls} />
                  : f.type === "image" ? <ImageInput value={val ?? ""} onChange={set} />
                  : f.type === "list" ? <ListEditor value={val ?? []} onChange={set} placeholder="Ekle (Enter)" />
                  : f.type === "toggle" ? <Toggle checked={!!val} onChange={set} label={f.hint ?? f.label} />
                  : <input value={val ?? ""} onChange={(e) => set(e.target.value)} className={inputCls} />;
                return (
                  <div key={f.name} className={f.full || f.type === "textarea" || f.type === "image" || f.type === "list" ? "md:col-span-2" : ""}>
                    <Field label={f.label} hint={f.type === "toggle" ? undefined : f.hint}>{control}</Field>
                  </div>
                );
              })}
            </div>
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
