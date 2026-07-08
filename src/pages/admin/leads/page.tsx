import { useEffect, useState } from "react";
import { Trash2, Phone, Mail, MessageCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Spinner, useToast } from "../components/ui";

const STATUS = [
  { value: "yeni", label: "Yeni", cls: "bg-red-50 text-[#E63329]" },
  { value: "arandi", label: "Arandı", cls: "bg-amber-50 text-amber-600" },
  { value: "kapandi", label: "Kapandı", cls: "bg-emerald-50 text-emerald-600" },
];

export default function AdminLeads() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const toast = useToast();

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("leads").select("*").order("created_at", { ascending: false });
    if (error) toast(error.message, "error");
    setRows(data ?? []);
    setLoading(false);
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, []);

  const setStatus = async (id: string, status: string) => {
    await supabase.from("leads").update({ status }).eq("id", id);
    setRows((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
  };
  const remove = async (id: string) => {
    if (!window.confirm("Bu talep silinsin mi?")) return;
    await supabase.from("leads").delete().eq("id", id);
    setRows((r) => r.filter((x) => x.id !== id));
    toast("Silindi");
  };

  if (loading) return <Spinner />;
  const filtered = filter === "all" ? rows : rows.filter((r) => r.status === filter);

  return (
    <div>
      <div className="flex gap-2 mb-5">
        {[{ value: "all", label: "Tümü" }, ...STATUS].map((s) => (
          <button key={s.value} onClick={() => setFilter(s.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${filter === s.value ? "bg-[#0A1F44] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
            {s.label} {s.value !== "all" && <span className="opacity-60">({rows.filter((r) => r.status === s.value).length})</span>}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((l) => (
          <div key={l.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col md:flex-row md:items-center gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-semibold text-gray-800">{l.name || "İsimsiz"}</p>
                {l.source === "whatsapp" && <MessageCircle size={13} className="text-emerald-500" />}
                <span className="text-[10px] text-gray-400">{new Date(l.created_at).toLocaleString("tr-TR")}</span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                {l.phone && <a href={`tel:${l.phone}`} className="inline-flex items-center gap-1 hover:text-[#E63329]"><Phone size={12} /> {l.phone}</a>}
                {l.email && <a href={`mailto:${l.email}`} className="inline-flex items-center gap-1 hover:text-[#E63329]"><Mail size={12} /> {l.email}</a>}
                {l.product && <span className="text-gray-600 font-medium">Ürün: {l.product}</span>}
              </div>
              {l.message && <p className="text-sm text-gray-600 mt-2 bg-gray-50 rounded-lg px-3 py-2">{l.message}</p>}
            </div>
            <div className="flex items-center gap-2">
              <select value={l.status} onChange={(e) => setStatus(l.id, e.target.value)}
                className={`text-xs font-semibold rounded-lg px-2.5 py-1.5 cursor-pointer border-0 ${STATUS.find((s) => s.value === l.status)?.cls ?? "bg-gray-100"}`}>
                {STATUS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
              <button onClick={() => remove(l.id)} className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 cursor-pointer"><Trash2 size={15} /></button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-center text-gray-400 py-16 text-sm">Talep bulunamadı.</p>}
      </div>
    </div>
  );
}
