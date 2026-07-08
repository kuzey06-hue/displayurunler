import { useEffect, useState } from "react";
import { fetchSiteSettings } from "@/lib/content";
import { saveSetting } from "@/lib/admin";
import type { SiteSettings } from "@/lib/types";
import { Btn, Field, Spinner, inputCls, useToast } from "../components/ui";

export default function AdminSettings() {
  const [s, setS] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchSiteSettings().then(setS).catch((e) => toast(e.message, "error")); }, []);
  if (!s) return <Spinner />;

  const save = async () => {
    setSaving(true);
    try {
      await Promise.all([
        saveSetting("contact", s.contact),
        saveSetting("social", s.social),
        saveSetting("seo", s.seo),
      ]);
      toast("Ayarlar kaydedildi");
    } catch (e: any) { toast("Hata: " + e.message, "error"); }
    finally { setSaving(false); }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <section className="bg-white rounded-2xl border border-gray-100 p-5">
        <h2 className="font-bold text-gray-900 text-sm mb-4">İletişim Bilgileri</h2>
        <div className="grid md:grid-cols-2 gap-x-5">
          <Field label="Telefon"><input value={s.contact.phone} onChange={(e) => setS({ ...s, contact: { ...s.contact, phone: e.target.value } })} className={inputCls} /></Field>
          <Field label="WhatsApp No" hint="Ülke koduyla, sadece rakam: 905550000000"><input value={s.contact.whatsapp} onChange={(e) => setS({ ...s, contact: { ...s.contact, whatsapp: e.target.value } })} className={inputCls} /></Field>
          <Field label="E-posta"><input value={s.contact.email} onChange={(e) => setS({ ...s, contact: { ...s.contact, email: e.target.value } })} className={inputCls} /></Field>
          <Field label="Adres"><input value={s.contact.address} onChange={(e) => setS({ ...s, contact: { ...s.contact, address: e.target.value } })} className={inputCls} /></Field>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-gray-100 p-5">
        <h2 className="font-bold text-gray-900 text-sm mb-4">Sosyal Medya</h2>
        <div className="grid md:grid-cols-2 gap-x-5">
          <Field label="Instagram"><input value={s.social.instagram} onChange={(e) => setS({ ...s, social: { ...s.social, instagram: e.target.value } })} className={inputCls} /></Field>
          <Field label="Facebook"><input value={s.social.facebook} onChange={(e) => setS({ ...s, social: { ...s.social, facebook: e.target.value } })} className={inputCls} /></Field>
          <Field label="LinkedIn"><input value={s.social.linkedin} onChange={(e) => setS({ ...s, social: { ...s.social, linkedin: e.target.value } })} className={inputCls} /></Field>
          <Field label="YouTube"><input value={s.social.youtube} onChange={(e) => setS({ ...s, social: { ...s.social, youtube: e.target.value } })} className={inputCls} /></Field>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-gray-100 p-5">
        <h2 className="font-bold text-gray-900 text-sm mb-4">SEO Varsayılanları</h2>
        <Field label="Site Başlığı"><input value={s.seo.title} onChange={(e) => setS({ ...s, seo: { ...s.seo, title: e.target.value } })} className={inputCls} /></Field>
        <Field label="Açıklama (meta description)"><textarea value={s.seo.description} onChange={(e) => setS({ ...s, seo: { ...s.seo, description: e.target.value } })} rows={2} className={inputCls} /></Field>
      </section>

      <div className="flex justify-end"><Btn onClick={save} loading={saving}>Ayarları Kaydet</Btn></div>
    </div>
  );
}
