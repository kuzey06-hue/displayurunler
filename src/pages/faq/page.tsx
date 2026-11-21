import { useState } from "react";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import WhatsAppFloat from "@/components/feature/WhatsAppFloat";
import { useFaqItems } from "@/lib/content";
import { useSeo, breadcrumbLd } from "@/lib/seo";

const faqCategories = ["Tümü", "Üretim & Teslimat", "Tasarım & Baskı", "Sipariş & Fiyat", "Garanti & Servis", "Ürün Bilgisi"];

export default function FaqPage() {
  const { data: faqItems } = useFaqItems();
  useSeo({
    title: "Sıkça Sorulan Sorular",
    description: "Display sistemleri, üretim süreci, teslimat ve baskı hakkında en çok sorulan soruların yanıtları.",
    path: "/sss",
    jsonLd: [
      ...(faqItems.length > 0
        ? [{
            "@type": "FAQPage",
            mainEntity: faqItems.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }]
        : []),
      breadcrumbLd([{ name: "Anasayfa", path: "/" }, { name: "Sıkça Sorulan Sorular", path: "/sss" }]),
    ],
  });
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("Tümü");

  const filteredFaqs = activeCategory === "Tümü" ? faqItems : faqItems.filter((f) => f.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-[#0A1F44] py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-4">Sıkça Sorulan Sorular</p>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Merak Ettikleriniz</h1>
            <p className="text-gray-400 max-w-xl mx-auto">Display sistemleri, üretim süreci ve hizmetlerimiz hakkında en çok sorulan sorular.</p>
          </div>
        </div>

        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <div className="flex flex-wrap gap-2 mb-10 justify-center">
              {faqCategories.map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${activeCategory === cat ? "bg-[#E63329] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredFaqs.map((faq) => (
                <div key={faq.id} className={`rounded-xl border transition-all duration-200 overflow-hidden ${openId === faq.id ? "border-[#E63329]/30 bg-red-50/50" : "border-gray-100 bg-white"}`}>
                  <button className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer" onClick={() => setOpenId(openId === faq.id ? null : faq.id)}>
                    <div className="flex items-start gap-3">
                      <span className="text-xs font-semibold text-[#E63329] bg-red-50 px-2 py-0.5 rounded-full whitespace-nowrap mt-0.5">{faq.category}</span>
                      <span className={`text-sm md:text-base font-semibold ${openId === faq.id ? "text-[#E63329]" : "text-[#0A1F44]"}`}>{faq.question}</span>
                    </div>
                    <div className={`w-7 h-7 flex items-center justify-center rounded-full flex-shrink-0 transition-all duration-200 ${openId === faq.id ? "bg-[#E63329] rotate-45" : "bg-gray-100"}`}>
                      <i className={`ri-add-line text-sm ${openId === faq.id ? "text-white" : "text-gray-500"}`} />
                    </div>
                  </button>
                  {openId === faq.id && (
                    <div className="px-6 pb-5">
                      <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-14 bg-[#FFF8F8] rounded-2xl p-8 text-center border border-red-100">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#25D366]/10 mx-auto mb-4">
                <i className="ri-whatsapp-line text-[#25D366] text-2xl" />
              </div>
              <h3 className="text-xl font-black text-[#0A1F44] mb-2">Sorunuzu Bulamadınız mı?</h3>
              <p className="text-gray-500 text-sm mb-6">WhatsApp üzerinden bize ulaşın, uzman ekibimiz size yardımcı olsun.</p>
              <a href="https://wa.me/905315713333?text=Merhaba%2C%20bir%20sorum%20var." target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#1ebe5d] transition-colors whitespace-nowrap">
                <i className="ri-whatsapp-line" />WhatsApp ile Sor
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
