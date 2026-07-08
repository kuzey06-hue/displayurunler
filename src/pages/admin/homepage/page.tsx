import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { fetchSiteSettings } from "@/lib/content";
import { saveSetting } from "@/lib/admin";
import type { SiteSettings, Stat } from "@/lib/types";
import { Btn, Field, Spinner, inputCls, useToast } from "../components/ui";

export default function AdminHomepage() {
  const [s, setS] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchSiteSettings().then(setS).catch((e) => toast(e.message, "error")); }, []);
  if (!s) return <Spinner />;

  const setStat = (i: number, patch: Partial<Stat>) => {
    const stats = s.stats.map((st, j) => (j === i ? { ...st, ...patch } : st));
    setS({ ...s, stats });
  };

  const save = async () => {
    setSaving(true);
    try {
      await Promise.all([saveSetting("home", s.home), saveSetting("stats", s.stats)]);
      toast("Anasayfa güncellendi");
    } catch (e: any) { toast("Hata: " + e.message, "error"); }
    finally { setSaving(false); }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <section className="bg-white rounded-2xl border border-gray-100 p-5">
        <h2 className="font-bold text-gray-900 text-sm mb-4">Hero Bölümü</h2>
        <Field label="Başlık"><input value={s.home.heroTitle} onChange={(e) => setS({ ...s, home: { ...s.home, heroTitle: e.target.value } })} className={inputCls} /></Field>
        <Field label="Alt Başlık"><textarea value={s.home.heroSubtitle} onChange={(e) => setS({ ...s, home: { ...s.home, heroSubtitle: e.target.value } })} rows={2} className={inputCls} /></Field>
      </section>

      <section className="bg-white rounded-2xl border border-gray-100 p-5">
        <h2 className="font-bold text-gray-900 text-sm mb-4">CTA Bölümü</h2>
        <Field label="CTA Başlık"><input value={s.home.ctaTitle} onChange={(e) => setS({ ...s, home: { ...s.home, ctaTitle: e.target.value } })} className={inputCls} /></Field>
        <Field label="CTA Alt Metin"><textarea value={s.home.ctaSubtitle} onChange={(e) => setS({ ...s, home: { ...s.home, ctaSubtitle: e.target.value } })} rows={2} className={inputCls} /></Field>
      </section>

      <section className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900 text-sm">İstatistikler</h2>
          <Btn variant="ghost" onClick={() => setS({ ...s, stats: [...s.stats, { value: "", label: "" }] })}><Plus size={14} /> Ekle</Btn>
        </div>
        <div className="space-y-2">
          {s.stats.map((st, i) => (
            <div key={i} className="flex items-center gap-2">
              <input value={st.value} onChange={(e) => setStat(i, { value: e.target.value })} placeholder="2000+" className={`${inputCls} max-w-[120px]`} />
              <input value={st.label} onChange={(e) => setStat(i, { label: e.target.value })} placeholder="Mutlu Müşteri" className={inputCls} />
              <button onClick={() => setS({ ...s, stats: s.stats.filter((_, j) => j !== i) })} className="text-gray-400 hover:text-red-500 cursor-pointer p-2"><X size={16} /></button>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-end"><Btn onClick={save} loading={saving}>Kaydet</Btn></div>
    </div>
  );
}
